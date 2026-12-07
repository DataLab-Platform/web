# Copyright (c) DataLab Platform Developers, BSD 3-Clause License
# See LICENSE file for details
"""Tests for the in-memory object model (panels, groups, objects)."""

from __future__ import annotations

import json

import numpy as np
import pytest


def test_default_panel_is_empty(fresh_bootstrap):
    bs = fresh_bootstrap
    tree = bs.get_panel_tree("signal")
    assert tree["kind"] == "signal"
    # ``ensure_default_group`` always materialises one empty group.
    assert len(tree["groups"]) == 1
    assert tree["groups"][0]["objects"] == []


def test_create_signal_creates_default_group(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("S1", np.linspace(0, 1, 10), np.zeros(10))
    tree = bs.get_panel_tree("signal")
    assert len(tree["groups"]) == 1
    objs = tree["groups"][0]["objects"]
    assert len(objs) == 1
    assert objs[0]["id"] == oid
    assert objs[0]["title"] == "S1"
    assert objs[0]["size"] == 10


def test_objects_receive_unique_persistent_uuids(fresh_bootstrap):
    bs = fresh_bootstrap
    source_id = bs.add_signal_from_arrays("S1", [0, 1], [0, 1])
    duplicate_id = bs.duplicate_object(source_id)
    objects = bs.get_panel_tree("signal")["groups"][0]["objects"]
    uuid_by_id = {obj["id"]: obj["uuid"] for obj in objects}

    assert uuid_by_id[source_id]
    assert uuid_by_id[duplicate_id]
    assert uuid_by_id[source_id] != uuid_by_id[duplicate_id]


def test_workspace_roundtrip_preserves_object_uuid(fresh_bootstrap):
    bs = fresh_bootstrap
    bs.add_signal_from_arrays("S1", [0, 1], [0, 1])
    original_uuid = bs.get_panel_tree("signal")["groups"][0]["objects"][0]["uuid"]

    payload = bs.save_workspace_to_bytes()
    bs.open_workspace_from_bytes("workspace.h5", payload, replace=True)

    restored_uuid = bs.get_panel_tree("signal")["groups"][0]["objects"][0]["uuid"]
    assert restored_uuid == original_uuid


def _image_tree_titles(bs) -> list[tuple[str, list[str]]]:
    return [
        (group["name"], [obj["title"] for obj in group["objects"]])
        for group in bs.get_panel_tree("image")["groups"]
    ]


def test_workspace_roundtrip_preserves_group_and_object_order(fresh_bootstrap):
    """HDF5 member names follow the panel order, as in DataLab Desktop."""
    import io

    import h5py

    bs = fresh_bootstrap
    titles = [f"Image {letter}" for letter in "MZAKCXBQ"]
    for title in titles[:5]:
        bs.add_image_from_array(title, np.zeros((2, 2)))
    gid = bs.create_group("image", "Second")
    for title in titles[5:]:
        bs.add_image_from_array(title, np.zeros((2, 2)), group_id=gid)
    expected = _image_tree_titles(bs)

    payload = bs.save_workspace_to_bytes()
    with h5py.File(io.BytesIO(payload), "r") as h5:
        groups = list(h5["DataLab_Ima"])
        assert [name.split(":")[0] for name in groups] == ["gi001", "gi002"]
        members = [name for name in h5["DataLab_Ima"][groups[1]] if name != "title"]
        assert [name.split(":")[0] for name in members] == ["i006", "i007", "i008"]
    bs.open_workspace_from_bytes("workspace.h5", payload, replace=True)

    assert _image_tree_titles(bs) == expected


def test_workspace_open_orders_numbered_members_numerically(fresh_bootstrap):
    """Members numbered beyond 999 do not sort before lower numbers."""
    import io

    import h5py

    bs = fresh_bootstrap
    for title in ("A", "B", "C"):
        bs.add_image_from_array(title, np.zeros((2, 2)))
    buffer = io.BytesIO(bs.save_workspace_to_bytes())
    with h5py.File(buffer, "r+") as h5:
        [group] = list(h5["DataLab_Ima"])
        members = h5["DataLab_Ima"][group]
        for index, title in enumerate(("A", "B", "C"), start=1):
            old_name = next(name for name in members if name.endswith(f": {title}"))
            members.move(old_name, f"i{index:03d}: {title}")
        members.move("i002: B", "i999: B")
        members.move("i003: C", "i1000: C")

    bs.open_workspace_from_bytes("workspace.h5", buffer.getvalue(), replace=True)

    assert _image_tree_titles(bs)[0][1] == ["A", "B", "C"]


def test_workspace_open_migrates_desktop_plotpy_annotations(fresh_bootstrap):
    """Desktop ``plotpy_json`` annotations become visible Web overlays."""
    bs = fresh_bootstrap
    oid = bs.add_image_from_array("Annotated", np.zeros((5, 5)))
    item_key = "AnnotatedRectangle_001"
    legacy_payload = {
        "type": "plotpy_item",
        "item_class": "AnnotatedRectangle",
        "plotpy_json": json.dumps(
            {
                item_key: {
                    "annotationparam": {"title": "Desktop rectangle"},
                    "shapeparam": {
                        "line": {
                            "style": "SolidLine",
                            "color": "#00aa00",
                            "width": 2.0,
                        },
                        "fill": {
                            "style": "NoBrush",
                            "color": "#00aa00",
                            "alpha": 0.0,
                        },
                    },
                    "points": [
                        "array",
                        [[1.0, 1.0], [3.0, 1.0], [3.0, 4.0], [1.0, 4.0]],
                        "float64",
                    ],
                    "closed": True,
                    "visible": True,
                },
                "plot_items": [item_key],
            }
        ),
    }
    bs._MODEL.get(oid).set_annotations([legacy_payload])
    payload = bs.save_workspace_to_bytes()

    bs.open_workspace_from_bytes("desktop-workspace.h5", payload, replace=True)

    restored_oid = bs.get_panel_tree("image")["groups"][0]["objects"][0]["id"]
    snapshot = bs.get_image_view_snapshot(restored_oid, [restored_oid], encoding="list")
    [annotation] = snapshot["graphical_annotations"]["items"]
    [shape] = snapshot["graphical_annotations"]["overlay"]["shapes"]
    assert annotation["kind"] == "rectangle"
    assert annotation["title"] == "Desktop rectangle"
    assert shape["type"] == "rect"
    assert (shape["x0"], shape["y0"], shape["x1"], shape["y1"]) == (
        1.0,
        1.0,
        3.0,
        4.0,
    )


def test_create_group_appends_after_default(fresh_bootstrap):
    bs = fresh_bootstrap
    bs.add_signal_from_arrays("S0", [0, 1, 2], [0, 0, 0])
    gid = bs.create_group("signal", "Custom")
    tree = bs.get_panel_tree("signal")
    assert [g["name"] for g in tree["groups"]][-1] == "Custom"
    assert tree["groups"][-1]["gid"] == gid


def test_rename_group_and_object(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("Old", [0, 1], [0, 0])
    gid = bs.get_panel_tree("signal")["groups"][0]["gid"]
    bs.rename_group(gid, "Renamed", kind="signal")
    bs.rename_object(oid, "NewName")
    tree = bs.get_panel_tree("signal")
    assert tree["groups"][0]["name"] == "Renamed"
    assert tree["groups"][0]["objects"][0]["title"] == "NewName"


def test_move_object_between_groups(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("S", [0, 1], [0, 0])
    gid_dst = bs.create_group("signal", "Dst")
    bs.move_object(oid, gid_dst)
    tree = bs.get_panel_tree("signal")
    src_group, dst_group = tree["groups"][0], tree["groups"][1]
    assert src_group["objects"] == []
    assert [o["id"] for o in dst_group["objects"]] == [oid]


def test_delete_object_and_group(fresh_bootstrap):
    bs = fresh_bootstrap
    oid1 = bs.add_signal_from_arrays("A", [0, 1], [0, 0])
    gid2 = bs.create_group("signal", "G2")
    oid2 = bs.add_signal_from_arrays("B", [0, 1], [0, 0])
    bs.move_object(oid2, gid2)

    bs.delete_object(oid1)
    assert all(
        o["id"] != oid1
        for g in bs.get_panel_tree("signal")["groups"]
        for o in g["objects"]
    )

    bs.delete_group(gid2, kind="signal")
    # Deleting the only remaining group still leaves a fresh default group.
    tree = bs.get_panel_tree("signal")
    assert len(tree["groups"]) == 1
    assert tree["groups"][0]["objects"] == []


def test_delete_unknown_object_is_noop(fresh_bootstrap):
    bs = fresh_bootstrap
    bs.delete_object("does-not-exist")  # must not raise


def test_panel_tree_dedupes_duplicate_object_ids(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("S", [0, 1], [0, 0])
    group = bs._MODEL.panel("signal").groups[0]
    # Simulate a corrupt-state path that re-inserted the same id into a
    # group. The read path must surface each object once so the front-end
    # never renders two tree rows / grid cells sharing a React key (keyed
    # by object id), which triggered a "duplicate key" warning + render
    # loop in the multi-image grid.
    group.object_ids.append(oid)
    assert group.object_ids == [oid, oid]
    tree = bs.get_panel_tree("signal")
    ids = [o["id"] for o in tree["groups"][0]["objects"]]
    assert ids == [oid]


def test_move_object_with_target_index(fresh_bootstrap):
    bs = fresh_bootstrap
    oids = [bs.add_signal_from_arrays(name, [0, 1], [0, 0]) for name in ("A", "B", "C")]
    gid = bs.get_panel_tree("signal")["groups"][0]["gid"]
    # Same-group reorder: move "C" to position 0
    bs.move_object(oids[2], gid, 0)
    order = [o["id"] for o in bs.get_panel_tree("signal")["groups"][0]["objects"]]
    assert order == [oids[2], oids[0], oids[1]]


def test_move_objects_preserves_order_and_index(fresh_bootstrap):
    bs = fresh_bootstrap
    oids = [
        bs.add_signal_from_arrays(name, [0, 1], [0, 0]) for name in ("A", "B", "C", "D")
    ]
    gid_src = bs.get_panel_tree("signal")["groups"][0]["gid"]
    gid_dst = bs.create_group("signal", "Dst")
    # Move B and D into the new group at position 0.
    bs.move_objects([oids[1], oids[3]], gid_dst, 0)
    tree = bs.get_panel_tree("signal")
    src_ids = [o["id"] for o in tree["groups"][0]["objects"]]
    dst_ids = [o["id"] for o in tree["groups"][1]["objects"]]
    assert src_ids == [oids[0], oids[2]]
    assert dst_ids == [oids[1], oids[3]]
    assert tree["groups"][0]["gid"] == gid_src


def test_signal_and_image_panels_are_isolated(fresh_bootstrap):
    bs = fresh_bootstrap
    bs.add_signal_from_arrays("S", [0, 1], [0, 0])
    bs.add_image_from_array("I", np.zeros((4, 4)))
    sig_tree = bs.get_panel_tree("signal")
    img_tree = bs.get_panel_tree("image")
    assert sig_tree["groups"][0]["objects"][0]["kind"] == "signal"
    assert img_tree["groups"][0]["objects"][0]["kind"] == "image"
    assert (
        sig_tree["groups"][0]["objects"][0]["id"]
        != img_tree["groups"][0]["objects"][0]["id"]
    )


@pytest.mark.parametrize("kind", ["signal", "image"])
def test_object_property_schema_omits_heavy_values(fresh_bootstrap, kind):
    """Property payload size does not grow with the scientific data array."""
    bs = fresh_bootstrap
    if kind == "signal":
        small_oid = bs.add_signal_from_arrays("Object", np.arange(3), np.arange(3))
        large_oid = bs.add_signal_from_arrays(
            "Object", np.arange(100_000), np.arange(100_000)
        )
    else:
        small_oid = bs.add_image_from_array("Object", np.zeros((2, 2)))
        large_oid = bs.add_image_from_array("Object", np.zeros((512, 512)))

    small = bs.get_object_property_schema(small_oid)
    large = bs.get_object_property_schema(large_oid)
    properties = large["schema"]["properties"]
    hidden_names = {
        name
        for name, prop in properties.items()
        if prop.get("x-guidata-kind") in {"float_array", "dict"}
    }

    assert hidden_names
    assert hidden_names.isdisjoint(large["values"])
    assert all(properties[name]["x-guidata-hide"] is True for name in hidden_names)
    small_size = len(json.dumps(small))
    large_size = len(json.dumps(large))
    assert large_size < 20_000
    assert abs(large_size - small_size) < 100


def test_signal_data_preview_is_bounded(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("Signal", np.arange(20), np.arange(20) ** 2)

    preview = bs.get_signal_data_preview(oid, head=3, tail=2)

    assert preview == {
        "size": 20,
        "indices": [0, 1, 2, 18, 19],
        "x": [0.0, 1.0, 2.0, 18.0, 19.0],
        "y": [0.0, 1.0, 4.0, 324.0, 361.0],
    }


def test_signal_data_preview_does_not_duplicate_short_signal(fresh_bootstrap):
    bs = fresh_bootstrap
    oid = bs.add_signal_from_arrays("Signal", [0, 1, 2], [3, 4, 5])

    preview = bs.get_signal_data_preview(oid)

    assert preview["indices"] == [0, 1, 2]
    assert preview["x"] == [0.0, 1.0, 2.0]
    assert preview["y"] == [3.0, 4.0, 5.0]


def test_rename_unknown_group_raises(fresh_bootstrap):
    bs = fresh_bootstrap
    bs.get_panel_tree("signal")  # ensure default group exists
    with pytest.raises(KeyError):
        bs.rename_group("not-a-real-gid", "x", kind="signal")


def test_duplicate_object_inserts_copy_after_source(fresh_bootstrap):
    bs = fresh_bootstrap
    src_id = bs.add_signal_from_arrays("Src", [0.0, 1.0, 2.0], [3.0, 4.0, 5.0])
    bs.add_signal_from_arrays("Sibling", [0.0, 1.0], [0.0, 0.0])
    new_id = bs.duplicate_object(src_id)
    objs = bs.get_panel_tree("signal")["groups"][0]["objects"]
    ids = [o["id"] for o in objs]
    # Duplicate is inserted right after the source.
    assert ids.index(new_id) == ids.index(src_id) + 1
    # Title is preserved by Sigima's ``copy()``.
    titles = {o["id"]: o["title"] for o in objs}
    assert titles[new_id] == titles[src_id]


def test_move_object_in_group_reorders(fresh_bootstrap):
    bs = fresh_bootstrap
    a = bs.add_signal_from_arrays("A", [0.0, 1.0], [0.0, 0.0])
    b = bs.add_signal_from_arrays("B", [0.0, 1.0], [0.0, 0.0])
    c = bs.add_signal_from_arrays("C", [0.0, 1.0], [0.0, 0.0])
    bs.move_object_in_group(c, -1)  # C: 2 -> 1
    ids = [o["id"] for o in bs.get_panel_tree("signal")["groups"][0]["objects"]]
    assert ids == [a, c, b]
    bs.move_object_in_group(a, 1)  # A: 0 -> 1
    ids = [o["id"] for o in bs.get_panel_tree("signal")["groups"][0]["objects"]]
    assert ids == [c, a, b]
    # Boundary moves are clamped silently.
    bs.move_object_in_group(c, -1)  # already first
    bs.move_object_in_group(b, 1)  # already last
    ids = [o["id"] for o in bs.get_panel_tree("signal")["groups"][0]["objects"]]
    assert ids == [c, a, b]
