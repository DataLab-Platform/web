window.BENCHMARK_DATA = {
  "lastUpdate": 1796667614348,
  "repoUrl": "https://github.com/DataLab-Platform/web",
  "entries": {
    "DataLab-Web perf (timings)": [
      {
        "commit": {
          "author": {
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut",
            "email": "1311787+PierreRaybaut@users.noreply.github.com"
          },
          "committer": {
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut",
            "email": "1311787+PierreRaybaut@users.noreply.github.com"
          },
          "id": "d13eb8a321471a469b0913bb86ab31729abcf24d",
          "message": "fix: align View action locale types with SupportedLocale\n\ntsc -b failed because buildViewActions typed the locale code as plain\nstring, rejecting the i18n SupportedLocale values and the readonly\navailableLocales array passed from App.\n\nAssisted-by: Claude Opus 4.8",
          "timestamp": "2026-06-26T09:46:40Z",
          "url": "https://github.com/DataLab-Platform/web/commit/d13eb8a321471a469b0913bb86ab31729abcf24d"
        },
        "date": 1782468351351,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1778.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 80.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 21.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 162.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 156,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 290.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 252.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 173.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 188.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 333.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 335,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "d13eb8a321471a469b0913bb86ab31729abcf24d",
          "message": "fix: align View action locale types with SupportedLocale\n\ntsc -b failed because buildViewActions typed the locale code as plain\nstring, rejecting the i18n SupportedLocale values and the readonly\navailableLocales array passed from App.\n\nAssisted-by: Claude Opus 4.8",
          "timestamp": "2026-06-26T11:46:40+02:00",
          "tree_id": "fe39f3917de53393e64010e8e61ce27dbeacc946",
          "url": "https://github.com/DataLab-Platform/web/commit/d13eb8a321471a469b0913bb86ab31729abcf24d"
        },
        "date": 1782469467691,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1894,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 51.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 233.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 166.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 350.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 259.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 184.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 157.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 337.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 320.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": false,
          "id": "d13eb8a321471a469b0913bb86ab31729abcf24d",
          "message": "fix: align View action locale types with SupportedLocale\n\ntsc -b failed because buildViewActions typed the locale code as plain\nstring, rejecting the i18n SupportedLocale values and the readonly\navailableLocales array passed from App.\n\nAssisted-by: Claude Opus 4.8",
          "timestamp": "2026-06-26T11:46:40+02:00",
          "tree_id": "fe39f3917de53393e64010e8e61ce27dbeacc946",
          "url": "https://github.com/DataLab-Platform/web/commit/d13eb8a321471a469b0913bb86ab31729abcf24d"
        },
        "date": 1782473107931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1395.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 90.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 168.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 149.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 246.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 172.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 185.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 159.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 246.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 234.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "5cfdfc3f9e552c178fbe7f3474c97e48bd45e8bb",
          "message": "feat: add isDiskStorageSupported instance method to RuntimeApi and update benchmarks",
          "timestamp": "2026-06-26T17:47:02+02:00",
          "tree_id": "f7bd2772c258e9338b2e05e27a90df5f6b36094d",
          "url": "https://github.com/DataLab-Platform/web/commit/5cfdfc3f9e552c178fbe7f3474c97e48bd45e8bb"
        },
        "date": 1782489009982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1580,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 74.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 22.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 159.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 144.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 319.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 236.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 184.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 188.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 298.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 307,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "6206853b532a1840d95602e4595e2327cc4ac281",
          "message": "feat: add theme option for demo GIF recording and update tests for theme handling",
          "timestamp": "2026-07-01T19:01:11+02:00",
          "tree_id": "5b0facc43bfa27aeaf7d6c1812cc3e313582e756",
          "url": "https://github.com/DataLab-Platform/web/commit/6206853b532a1840d95602e4595e2327cc4ac281"
        },
        "date": 1782925476484,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1729.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 90.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 15.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 183.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 151.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 258.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 272.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 180.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 179.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 306.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 290.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "c98dcc027f68a1aa19af311c20abd28dd0070e18",
          "message": "fix: keep command palette search results relevant for short queries\n\nFixes #8",
          "timestamp": "2026-07-08T19:05:30+02:00",
          "tree_id": "16a7a401d06607ee5bb0fcbad459cff8675f1958",
          "url": "https://github.com/DataLab-Platform/web/commit/c98dcc027f68a1aa19af311c20abd28dd0070e18"
        },
        "date": 1783530548001,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1563.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 47,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 26.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 230.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 213.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 309.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 289.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 251.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 250.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 382.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 380.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "493884fa0b61823b5d39cebcfb597dab4d883cc3",
          "message": "fix: clarify file destination when saving or exporting\n\nPrefer the native \"Save as…\" picker (Chromium) for every save/export\naction, with a non-modal toast confirming the destination when\nbrowsers fall back to a plain download; warn before \"Save to\ndirectory\" silently falls back the same way.\n\nFixes #7",
          "timestamp": "2026-07-08T19:12:34+02:00",
          "tree_id": "e544117fd9bf2044a00235f89740aac10e0ccf96",
          "url": "https://github.com/DataLab-Platform/web/commit/493884fa0b61823b5d39cebcfb597dab4d883cc3"
        },
        "date": 1783530967697,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1744.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 74.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 14,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 198.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 189.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 262.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 225,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 248.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 226.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 357.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 312.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "510626ea2db738605275d22921c7978b3f4b2586",
          "message": "fix: install tifffile so TIFF images can be saved and opened",
          "timestamp": "2026-07-08T19:37:40+02:00",
          "tree_id": "499fe11e59a91c283c06217b0763b5d9213ab76a",
          "url": "https://github.com/DataLab-Platform/web/commit/510626ea2db738605275d22921c7978b3f4b2586"
        },
        "date": 1783532453835,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1886.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 81.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 43.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 147.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 159.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 317.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 236.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 194.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 173.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 305.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 344,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "973e154661e0bff12bda41632816b906e31a335f",
          "message": "chore(perf): track ram Δheap as trend-only, not a determinist gate\n\nRAM-mode peak heap growth holds the full working set and is\nallocator-dependent, so single-sample swings trigger false regressions.\nKeep disk Δheap as the deterministic guard.",
          "timestamp": "2026-07-09T11:05:09+02:00",
          "tree_id": "7f6bafeabdab75dcb31f215e9e28de51a02fc773",
          "url": "https://github.com/DataLab-Platform/web/commit/973e154661e0bff12bda41632816b906e31a335f"
        },
        "date": 1783588718005,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1771.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 93.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 196.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 185.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 272.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 196.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 224,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 206.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 339.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 309.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "5be99ea07c1e42d18a29e68adf6a90cd88ce7331",
          "message": "fix: stringify HDF5 reference attributes in the h5 browser\n\nFixes #9",
          "timestamp": "2026-07-15T10:06:10+02:00",
          "tree_id": "776831a055c37ae9550fcd8cd8d417eed1aa6b08",
          "url": "https://github.com/DataLab-Platform/web/commit/5be99ea07c1e42d18a29e68adf6a90cd88ce7331"
        },
        "date": 1784102965272,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1771.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 80.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 18.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 179.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 137.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 270.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 175.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 180.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 174.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 314.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 320.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "7495830b900a531c4bc19f3c3e99424abacc7a5a",
          "message": "update changelog",
          "timestamp": "2026-07-15T10:46:28+02:00",
          "tree_id": "fabc1128ea257b4094ba4e9c78d341de24b3684c",
          "url": "https://github.com/DataLab-Platform/web/commit/7495830b900a531c4bc19f3c3e99424abacc7a5a"
        },
        "date": 1784105388796,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1486.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 81.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 193.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 158.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 254.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 235.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 166.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 190.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 303.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 367.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "71eed641280b97d8886af60bf7590b0905256a00",
          "message": "feat(image): default to outlier-eliminated contrast (match desktop)\n\nImages now open with the central 98% of the histogram mass, mirroring\ndesktop's ima_eliminate_outliers (2%) instead of raw min/max, which\ncould wash out contrast on a few extreme pixels. Auto button resets to\nthe same range.",
          "timestamp": "2026-07-15T14:21:30+02:00",
          "tree_id": "455cd23d190cd617305224e2a4fe68e6b1d18bf4",
          "url": "https://github.com/DataLab-Platform/web/commit/71eed641280b97d8886af60bf7590b0905256a00"
        },
        "date": 1784118291699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1957.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 187.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 21.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 201.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 163.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 306,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 204.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 153.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 186.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 279,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 329,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "fa72c58e644fe752637510846b30d5c16438ebd8",
          "message": "feat(demo): enhance GIF generation with lossless frame capture and quality options",
          "timestamp": "2026-07-18T11:09:40+02:00",
          "tree_id": "4cde73033333448da8b3020e85c2f2f254910df6",
          "url": "https://github.com/DataLab-Platform/web/commit/fa72c58e644fe752637510846b30d5c16438ebd8"
        },
        "date": 1784365984881,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1690,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 198.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 29.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 189.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 118.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 295.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 245.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 227.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 212.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 341.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 346.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "31cf3779e4d4bcc4956b00aedae4d7f6262b09f9",
          "message": "v0.6.3",
          "timestamp": "2026-07-18T11:15:05+02:00",
          "tree_id": "4aab9fb2756ea450d019b9dc688335cf5814632b",
          "url": "https://github.com/DataLab-Platform/web/commit/31cf3779e4d4bcc4956b00aedae4d7f6262b09f9"
        },
        "date": 1784366309693,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1739.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 180,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 33.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 160.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 147.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 281.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 232,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 174.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 155.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 314.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 306.4,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "31cf3779e4d4bcc4956b00aedae4d7f6262b09f9",
          "message": "v0.6.3",
          "timestamp": "2026-07-18T11:15:05+02:00",
          "tree_id": "4aab9fb2756ea450d019b9dc688335cf5814632b",
          "url": "https://github.com/DataLab-Platform/web/commit/31cf3779e4d4bcc4956b00aedae4d7f6262b09f9"
        },
        "date": 1784366325838,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 1867.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 124.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · plotly draw",
            "value": 31,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 156.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 187.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 157.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 163.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 261.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 187.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 194.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 187.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 356.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 322.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": false,
          "id": "15720f092e23593256e1b5cd5968fed6c7153536",
          "message": "perf(startup): defer heavy runtime and plotting bundles\n\nLazy-load Plotly views and prewarm primary plots during Pyodide startup.\nKeep the main runtime, Python payloads, and CodeMirror out of worker startup.\nShare Plotly loading and extract lightweight OPFS capability detection.\nEnforce preload invariants and a 375 KiB gzip initial-JS budget at build time.",
          "timestamp": "2026-08-02T19:53:58+02:00",
          "tree_id": "6598aac9f33feb409071bcd0ea083b747df2d3a2",
          "url": "https://github.com/DataLab-Platform/web/commit/15720f092e23593256e1b5cd5968fed6c7153536"
        },
        "date": 1785696183917,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 281.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 154,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 265.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 16.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 120.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [10000 pts]",
            "value": 19.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 114,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 41.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 330.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 274.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 153.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [100000 pts]",
            "value": 5.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 78,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 51.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 408.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 344.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 134.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [500000 pts]",
            "value": 12.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 98,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 29,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 286.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 214.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 81.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [1000000 pts]",
            "value": 18.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 158,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 28.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 275.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 275.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 204.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 171.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 288.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 257.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 198,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 195.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 329.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 305.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "257b492c4d5dc1946319d5daabf404a21483b45b",
          "message": "fix(interactive-fit): enhance fit type handling and metadata validation",
          "timestamp": "2026-08-03T07:16:53+02:00",
          "tree_id": "1a77821349bcb71233fbf61fcc16d1b4834e8cca",
          "url": "https://github.com/DataLab-Platform/web/commit/257b492c4d5dc1946319d5daabf404a21483b45b"
        },
        "date": 1785734404179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 245.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 12.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 63.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 231.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 14.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 99.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [10000 pts]",
            "value": 2.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 16.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 208.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 213.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 103.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [100000 pts]",
            "value": 3.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 73,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 40.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 396.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 282.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 125.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [500000 pts]",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 29,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 247.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 257.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 90.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [1000000 pts]",
            "value": 10.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 89,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 227.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 206.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 190,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 156.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 198.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 252.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 182.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 162.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 258.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 221.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": false,
          "id": "a24827dd60a2aca9d5c0a856f631a60ae47895c5",
          "message": "fix: restore faithful LOD rendering and import panel routing\n\nKeep the current spatial image at full resolution while bounding previews.\nResync signal LOD after Plotly resizes and stabilize related E2E checks.\nRoute imported objects to their matching panel before selecting them.",
          "timestamp": "2026-08-03T08:43:54+02:00",
          "tree_id": "f0597019682f6c1fe0c35ca4ad6be1ef419425b4",
          "url": "https://github.com/DataLab-Platform/web/commit/a24827dd60a2aca9d5c0a856f631a60ae47895c5"
        },
        "date": 1785739690547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 233.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 16.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 85.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 213.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 20.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 104.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [10000 pts]",
            "value": 11.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 89,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 22.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 290.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 254.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 202.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [100000 pts]",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 62,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 316.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 382.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 226.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [500000 pts]",
            "value": 16,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 92,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 19.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 394.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 329.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 335,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [1000000 pts]",
            "value": 15.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 113,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 38.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 271.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 292,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 204.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 176,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 271.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 234.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 199.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 185.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 347.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 365.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "12440460f065ed46fc5f7be796d1b8497d377231",
          "message": "fix(signal-plot): restore large-signal rendering performance\n\nPreserve Plotly's historical revision for single-signal views to avoid full\ntrace reconciliation. This reduces 1M-point selection from ~360 ms to ~80 ms\nwhile retaining the new revision semantics for multi-signal layouts.",
          "timestamp": "2026-08-03T11:34:27+02:00",
          "tree_id": "298ef88abc0607b21a96f9e4fa72d76895019f17",
          "url": "https://github.com/DataLab-Platform/web/commit/12440460f065ed46fc5f7be796d1b8497d377231"
        },
        "date": 1785749887050,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 283.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 10.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 66.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 262.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 20.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 22.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [10000 pts]",
            "value": 33.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 29.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 326.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 301.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 86.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [100000 pts]",
            "value": 9.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 123,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 43.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 337,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 302,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 48.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [500000 pts]",
            "value": 5.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 78,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 13.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 281.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 218.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 63,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch [1000000 pts]",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 47.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 331,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 218.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 208.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 183.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 265.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 301.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 198.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 195,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 277.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 230.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "8ec94c0933aa13d876db4c3a9fb1aff7be3b1440",
          "message": "test(perf): stabilize signal fetch benchmarks\n\nWarm up each fetch and report the median of five measured transfers.\nKeep all samples in raw artifacts, but track only stable 500k and 1M\ntimings under a renamed series to prevent false performance alerts.",
          "timestamp": "2026-08-03T11:54:46+02:00",
          "tree_id": "bceb61ca928f9e6c80b13ac8ef92f64286598900",
          "url": "https://github.com/DataLab-Platform/web/commit/8ec94c0933aa13d876db4c3a9fb1aff7be3b1440"
        },
        "date": 1785751082577,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 207.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 72.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 194.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 13.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 68.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 22.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 250.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 231.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 57.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 29.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 334.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 394.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 67.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 15,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 113,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 20.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 238.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 226.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 54.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 20.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 36.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 251.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 278.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 167,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 148.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 235.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 302,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 146.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 159,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 274.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 259.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "25854736dac0768b05ae67f4f92d196e3229a957",
          "message": "ci(perf): stop noisy timing alerts\n\nKeep wall-clock benchmarks in history and workflow summaries, but stop\nposting alerts for relative fluctuations on shared runners. Deterministic\nmemory and payload metrics remain actionable regression guards.",
          "timestamp": "2026-08-03T12:09:19+02:00",
          "tree_id": "ef2f6cae583d800ef30910eaabe5b4980ec6c13c",
          "url": "https://github.com/DataLab-Platform/web/commit/25854736dac0768b05ae67f4f92d196e3229a957"
        },
        "date": 1785751989941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 282.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 57.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 106.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 273.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 8.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 197.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 62,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 32.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 382.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 301.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 78.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 65,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 31,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 317.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 349.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 78.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 126,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 25.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 325.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 416.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 123.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 18,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 178,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 34.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 273.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 261.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 196.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 180,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 271.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 330.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 201,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 228.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 348.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 350.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "713769cc6d94f2e4b9e607faab79ab5cf6ecd29f",
          "message": "v0.7.0",
          "timestamp": "2026-08-03T16:53:49+02:00",
          "tree_id": "4175cadcbc6753895c48eb735a9bc694e1428565",
          "url": "https://github.com/DataLab-Platform/web/commit/713769cc6d94f2e4b9e607faab79ab5cf6ecd29f"
        },
        "date": 1785769084892,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 288,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 19.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 87.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 281.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 6.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 68.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 23.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 312.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 267,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 70.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 65,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 30.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 319.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 458,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 65.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 17.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 28.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 285.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 266.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 77.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 20.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 146,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 27.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 305.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 256.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 187.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 165,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 271.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 313.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 176.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 193.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 338.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 307.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "713769cc6d94f2e4b9e607faab79ab5cf6ecd29f",
          "message": "v0.7.0",
          "timestamp": "2026-08-03T16:53:49+02:00",
          "tree_id": "4175cadcbc6753895c48eb735a9bc694e1428565",
          "url": "https://github.com/DataLab-Platform/web/commit/713769cc6d94f2e4b9e607faab79ab5cf6ecd29f"
        },
        "date": 1785770094554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 239.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 14.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 56.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 231,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 8.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 230.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 90,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 33.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 351.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 237.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 79.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 60,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 29.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 340,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 357.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 166.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 8.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 110,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 19.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 337.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 331.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 111.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 15.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 172,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 30.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 262.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 227.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 178.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 160.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 252.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 216.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 186,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 168.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 326.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 318.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "73bdb614428eeb206f7510ae6e6f1ed0a22b779d",
          "message": "feat: support mixed signal axis groups\n\nAdd a transactional axis organizer for shared and separate signal plots.\nPersist group assignments by object UUID and restore them across selections.\nSynchronize compatible X axes and share layouts with detached plot views.\nPreserve unique object UUIDs across creation, duplication, and HDF5 reloads.\nAdd French translations, release notes, and unit, Python, and E2E coverage.\n\nCloses #16",
          "timestamp": "2026-08-06T14:15:15+02:00",
          "tree_id": "da466b1f65dfdfd479efa0ecf0da2b3d9903de61",
          "url": "https://github.com/DataLab-Platform/web/commit/73bdb614428eeb206f7510ae6e6f1ed0a22b779d"
        },
        "date": 1786018747924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 314.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 17.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": -2.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 307.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 6.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 27.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 19.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 272.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 212.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 76.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 66,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 33.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 349.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 321.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 180.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 17.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 104,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 19.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 338.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 239.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 128.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 13,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 202,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 20,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 288.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 228.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.8,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 165.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 167.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 288.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 319.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 153,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 190.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 305.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 323.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "16517c08b40b79f2498fd13f3515729eb815ca19",
          "message": "feat: add demo workspaces and preload functionality for deep linking",
          "timestamp": "2026-08-07T15:08:47+02:00",
          "tree_id": "7643062d7f5955b04ba3c4646228e3395b4bc0fb",
          "url": "https://github.com/DataLab-Platform/web/commit/16517c08b40b79f2498fd13f3515729eb815ca19"
        },
        "date": 1786108364761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 201.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 12.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 194,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 76.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 57,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 23.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 243.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 263.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 86.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 106,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 51.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 437.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 336.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 186,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 10.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 16.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 388,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 248.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 93.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 26.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 174,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 36.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 377.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 244.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 208.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 184.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 291.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 349.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 205.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 222.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 383.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 343.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "ef13d21501b58f1e1f77644f1371882b718bdc72",
          "message": "v0.8.0",
          "timestamp": "2026-08-07T15:27:13+02:00",
          "tree_id": "5577bcf7170616f7e9450f2efc0839cfbb4f4fe8",
          "url": "https://github.com/DataLab-Platform/web/commit/ef13d21501b58f1e1f77644f1371882b718bdc72"
        },
        "date": 1786109491324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 383.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 14.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 68,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 358.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 56.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 22.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 399.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 340.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 128.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 107,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 66.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 439.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 359.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 98,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 15.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 125,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 59.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 382.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 288.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 86.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 263,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 32.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 319.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 257.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 196.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 156.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 267.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 309.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 188,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 209.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 338.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 294.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "ef13d21501b58f1e1f77644f1371882b718bdc72",
          "message": "v0.8.0",
          "timestamp": "2026-08-07T15:27:13+02:00",
          "tree_id": "5577bcf7170616f7e9450f2efc0839cfbb4f4fe8",
          "url": "https://github.com/DataLab-Platform/web/commit/ef13d21501b58f1e1f77644f1371882b718bdc72"
        },
        "date": 1786109511816,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 270.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 65.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 255.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 15.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 73.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 62,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 26.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 344.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 303.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 146.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 78,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 45.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 368.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 378,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 130.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 10.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 159,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 42.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 347.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 327.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 94.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 12.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 186,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 346.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 399.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 160.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 217.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 217.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 167.2,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 346.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 310,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 270.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 251.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 373.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 371.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "61e2a73b3b195b15cf1cc54a2190f1ef00f660c2",
          "message": "chore: release 0.9.0\n\nAssisted-by: GitHub Copilot",
          "timestamp": "2026-08-11T20:35:37+02:00",
          "tree_id": "182de90ce3432cb61bce1c2478c6b09bdf9b0622",
          "url": "https://github.com/DataLab-Platform/web/commit/61e2a73b3b195b15cf1cc54a2190f1ef00f660c2"
        },
        "date": 1786473738267,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 277.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 55.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 89.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 269.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 7.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 61.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 259.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 225.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 117.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 65,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 313,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 348.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 159,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 16.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 129,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 23.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 278,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 330.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 110.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 188,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 17,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 297.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 339,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 186.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 169.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.3,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 261.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 292.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 179.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 175.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 326.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 332.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "61e2a73b3b195b15cf1cc54a2190f1ef00f660c2",
          "message": "chore: release 0.9.0\n\nAssisted-by: GitHub Copilot",
          "timestamp": "2026-08-11T20:35:37+02:00",
          "tree_id": "182de90ce3432cb61bce1c2478c6b09bdf9b0622",
          "url": "https://github.com/DataLab-Platform/web/commit/61e2a73b3b195b15cf1cc54a2190f1ef00f660c2"
        },
        "date": 1786473741060,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 227.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 58.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 59.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 202.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 69,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 63,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 23.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 332.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 250.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 113.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 85,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 51.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 400.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 405.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 131.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 9.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 149,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 19.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 336.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 252.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 119.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 17,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 154,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 20.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 288.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 286.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 195,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 171.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.4,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 273.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 253,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 139.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 202.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 367.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 305.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "6e484928fb17168ef7cff1f492a617caf52c7efa",
          "message": "fix: adapt Vitest crypto inputs for Node 20\n\nNormalize cross-realm BufferSource values in the jsdom Web Crypto adapter.\n\nAssisted-by: GitHub Copilot",
          "timestamp": "2026-08-11T22:28:50+02:00",
          "tree_id": "fc778e32d7e5dd80337c85bcf95fc92d88658cac",
          "url": "https://github.com/DataLab-Platform/web/commit/6e484928fb17168ef7cff1f492a617caf52c7efa"
        },
        "date": 1786480474968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 219,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 13.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 65.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 203.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 15.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 91.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 71,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 54.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 461.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 258.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 96.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 64,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 31.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 354.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 406.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 155.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 10.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 133,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 38.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 311.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 298.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 164.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 21.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 130,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 354.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 303.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 230.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 208.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.3,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 299.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 321,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 766.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 235.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 283.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 318.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "6e484928fb17168ef7cff1f492a617caf52c7efa",
          "message": "fix: adapt Vitest crypto inputs for Node 20\n\nNormalize cross-realm BufferSource values in the jsdom Web Crypto adapter.\n\nAssisted-by: GitHub Copilot",
          "timestamp": "2026-08-11T22:28:50+02:00",
          "tree_id": "fc778e32d7e5dd80337c85bcf95fc92d88658cac",
          "url": "https://github.com/DataLab-Platform/web/commit/6e484928fb17168ef7cff1f492a617caf52c7efa"
        },
        "date": 1786480486792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 317.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 32.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 33.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 299.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 18.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 66.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 26.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 315.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 277.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 136.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 99,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 50.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 392.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 295.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 99.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 12.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 120,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 18.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 346.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 220,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 119.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 19.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 166,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 20.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 333.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 293.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 206.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 198.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.3,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 293.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 296.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 241.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 225.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 350.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 362.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "2bc1db86023d43cd98102ac0d77f8cca53cc52b4",
          "message": "refactor: adopt native guidata browser APIs\n\nRequire guidata 3.15, retire the obsolete backend backport, and retain\nonly the FloatArray schema hints still missing upstream. Distinguish\ninferred and live audits before removing future shims.\n\nAssisted-by: GPT-5.6 Sol",
          "timestamp": "2026-08-20T16:18:26+02:00",
          "tree_id": "f5683fe3d7f3b89564fc1fd0182554b03bc82c9a",
          "url": "https://github.com/DataLab-Platform/web/commit/2bc1db86023d43cd98102ac0d77f8cca53cc52b4"
        },
        "date": 1787235805041,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 303.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 18.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 80.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 284.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 19.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 77.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 0,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 48,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 290.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 212.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 104,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 77,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 41.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 362.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 406,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 111.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 16,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 174,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 20.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 367.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 332.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 106.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 19.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 131,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 27,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 299.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 261.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 209.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 197.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.3,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 255.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 276.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 216.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 185.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 335.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 335.5,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "f5dcaa33e8df634bba71e2b7ea742e88bafb20dc",
          "message": "refactor: make runtime package specs configurable\n\nPreserve main's Sigima 1.1.6 and guidata 3.15.0 defaults while allowing coordinated local wheel testing through Vite.\n\nAssisted-by: GitHub Copilot",
          "timestamp": "2026-08-20T18:18:46+02:00",
          "tree_id": "72aa20cd915a2774e2a07d457b962bd313668b30",
          "url": "https://github.com/DataLab-Platform/web/commit/f5dcaa33e8df634bba71e2b7ea742e88bafb20dc"
        },
        "date": 1787243253899,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 256.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 13.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 33.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 236.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 20.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 60.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 59,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 22.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 327.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 324.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 115.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 77,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 45.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 359.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 282.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 164.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 99,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 288.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 300.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 88.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 15.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 162,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 27.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 308.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 302.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 224.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 202.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.3,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 309.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 310.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 278,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 221.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 347.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 316.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "50878e779dc16a439920ab4f6bb9bc5c2ac8fa47",
          "message": "chore: release 0.10.0\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-10-20T17:14:46+02:00",
          "tree_id": "44fe0dda02a4c3dfb9bb2346ed6cc6efd441b63a",
          "url": "https://github.com/DataLab-Platform/web/commit/50878e779dc16a439920ab4f6bb9bc5c2ac8fa47"
        },
        "date": 1792510554022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 485.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 19,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 200.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 479.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 6.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 153.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 252,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 319.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 237.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 131.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 113,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 57.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 343.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 205.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 130.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 8.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 12.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 264,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 230.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 112.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 18.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 125,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 17,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 330.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 214.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 187.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 146.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 331.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 290.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 173,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 174.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 353.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 309.4,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 100.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 92.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 40.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 144.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 180.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 134.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 135.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 38,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 112.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 261.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 361,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 175.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 360.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 246.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 270.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 387.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 45.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 154.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 216,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 59.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 59.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 230.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 278.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 215.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 222.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 161.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 307.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 368.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 197.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 367.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 320,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 386.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 414.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "50878e779dc16a439920ab4f6bb9bc5c2ac8fa47",
          "message": "chore: release 0.10.0\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-10-20T17:14:46+02:00",
          "tree_id": "44fe0dda02a4c3dfb9bb2346ed6cc6efd441b63a",
          "url": "https://github.com/DataLab-Platform/web/commit/50878e779dc16a439920ab4f6bb9bc5c2ac8fa47"
        },
        "date": 1792510614736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 475.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 17.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 28.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 455.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 19.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 123.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 196,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 23.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 286,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 251.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 84,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 407,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 303.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 85.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 311,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 242.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 105.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 23,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 155,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 31.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 305.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 243,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 226.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 177.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 362.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 316.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 215.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 207.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 430.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 421.4,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 45.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 140.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 190.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 59.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 71.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 278.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 291.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 234.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 249.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 55,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 128.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 292,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 405.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 205.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 479.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 249.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 459.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 471.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 35.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 127.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 119.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 38.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 45.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 282.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 271.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 175.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 244.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1.8,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 148.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 367.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 438.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 247.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 402.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 353.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 462.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 355.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "98c5b7f3c631c80c177bd73692b192b9c0c0e3ba",
          "message": "chore(release): rehearse the release workflow with 0.10.1-rc1\n\nRelease candidate used only to rehearse the release workflow based on DataLab-Platform/release-actions (PR #88). Not meant to be merged.\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-07T17:22:43+01:00",
          "tree_id": "943955c155a639ba325447109681c8c2d37075b4",
          "url": "https://github.com/DataLab-Platform/web/commit/98c5b7f3c631c80c177bd73692b192b9c0c0e3ba"
        },
        "date": 1794068900351,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 224.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 13.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 123.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 194.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 30.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 108.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 256.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 199,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 133.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 82,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 42.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 293.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 301.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 64.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 99,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 13.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 243.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 208.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 73.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 100,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 66.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 277.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 245,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 149.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 154.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 252.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 228.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 179.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 135.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 282.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 321.8,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 35.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 136.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 126.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 44.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 41.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 196.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 216.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 185.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 184.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 108.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 258.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 336.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 161.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 372.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 253.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 337.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 342.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 137.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 135.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 51.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 179.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 201.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 136.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 198,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 48,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 142.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 315.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 351.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 223.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 338.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 159.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 236.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 287.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "8c5c387e2434e1b3dc43fcbc5f44e42d07b1af11",
          "message": "chore(release): rehearse the release workflow on main with 0.10.1-rc2\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-07T18:21:06+01:00",
          "tree_id": "8f746b43adb918f9e342931d4edbff506c42d173",
          "url": "https://github.com/DataLab-Platform/web/commit/8c5c387e2434e1b3dc43fcbc5f44e42d07b1af11"
        },
        "date": 1794072462313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 382.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 139.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 367.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 15,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 137.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 223,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 44.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 249.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 209.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 88.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 94,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 17.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 341.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 249.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 107.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 9.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 93,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 275.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 212.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 67.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 12.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 17,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 260.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 229.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 171.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 127.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 297.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 250.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 146.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 157.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 314.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 305.9,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 41.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 150.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 160.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 58.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 53.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 223.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 223.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 216.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 213.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 40,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 132.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 295.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 344.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 176.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 322,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 212.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 327.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 365.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 48.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 112.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 156.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 62.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 73.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 236.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 271.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 231.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 218.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 125.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 207,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 325.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 157.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 357.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 273.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 368,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 253,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "342dee2200abcdca08b2760673fd8f2f0632b75d",
          "message": "Merge pull request #89 from DataLab-Platform/ci/release-procedure-main\n\nci(release): publish releases from a CI-prepared draft release (main)",
          "timestamp": "2026-11-07T18:38:22+01:00",
          "tree_id": "9d28fd2b6d6348ed9bf6803ef1ef8e09a75ee7b6",
          "url": "https://github.com/DataLab-Platform/web/commit/342dee2200abcdca08b2760673fd8f2f0632b75d"
        },
        "date": 1794073539121,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 436.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 38.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 412.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 180.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 261,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 26.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 236,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 209.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 95.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 78,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 38.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 368.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 371.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 87.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 115,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 245.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 250.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 104.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 155,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 28.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 268.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 248,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 181,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 159.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 373.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 246.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 193,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 177.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 409,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 388.6,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 41.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 206.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 201,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 68.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 61.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 281.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 275.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 249.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 256.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 158.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 345.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 381.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 216.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 423.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 254,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 446.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 450.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 47,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 125.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 142.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 38.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 75.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 290,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 306.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 289.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 229.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 69,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 203.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 333.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 382.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 204.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 443.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 201.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 317.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 297.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "6db59ff7fd12ec7570a15d008dfa8f8638a7dacc",
          "message": "v0.11.0",
          "timestamp": "2026-11-07T20:30:36+01:00",
          "tree_id": "f3cc8774eab5ff5d467da70b0a0c47f1f9b1decf",
          "url": "https://github.com/DataLab-Platform/web/commit/6db59ff7fd12ec7570a15d008dfa8f8638a7dacc"
        },
        "date": 1794080227856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 359,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 15.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 143,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 347.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 132.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 182,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 18.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 256.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 249.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 131.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 79,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 33.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 379.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 207.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 98.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 4.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 88,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 12.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 244.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 221,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 68.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 14.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 27.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 294.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 237.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 171.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 160.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 250.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 214.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 188.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 188,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 327.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 324.7,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 31.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 138.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 128.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 37.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 53.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 179.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 220.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 169,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 189,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 155.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 319.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 334.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 219,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 335.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 161.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 352.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 273.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 23.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 125.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 135.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 49.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 53.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 198.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 232.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 193.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 183.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 42,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 165.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 340.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 332.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 168.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 365.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 253.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 381.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 355.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "6db59ff7fd12ec7570a15d008dfa8f8638a7dacc",
          "message": "v0.11.0",
          "timestamp": "2026-11-07T20:30:36+01:00",
          "tree_id": "f3cc8774eab5ff5d467da70b0a0c47f1f9b1decf",
          "url": "https://github.com/DataLab-Platform/web/commit/6db59ff7fd12ec7570a15d008dfa8f8638a7dacc"
        },
        "date": 1794080259639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 449.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 66.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 434.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 15.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 195.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 267,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 35.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 298.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 300.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 155.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 155,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 387.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 322.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 102.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 8.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 187,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 29.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 279.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 252.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 139.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 33.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 155,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 17.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 295,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 222.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 214.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 171.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 315,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 286.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 183.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 211.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 405.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 383,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 38.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 124.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 118.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 38.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 44.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 277.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 283.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 247.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 235,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 235,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 368.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 422.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 162.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 425.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 228,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 320.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 356,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 32.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 198.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 159.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 60.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 73.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 292.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 266.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 199,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 268.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1.9,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 53,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 175.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 387.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 418.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 212.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 436.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 354.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 461.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 452.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "d98fa5b5091ea3bd57c1df5531f37982a105976d",
          "message": "v0.11.1\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-12T13:20:00+01:00",
          "tree_id": "dd22a357dd113dd8c8e5fe6726ca11b9795894ea",
          "url": "https://github.com/DataLab-Platform/web/commit/d98fa5b5091ea3bd57c1df5531f37982a105976d"
        },
        "date": 1794486370509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 234,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 16.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 112.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 221,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 13,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 139.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 233,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 21.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 260.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 200,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 101.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 72,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 41.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 294.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 225.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 77.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 8.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 80,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 51.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 266.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 212,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 75.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 16,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 84,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 49.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 279.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 228.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 213.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 176.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 272.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 269.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 240.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 238.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 313.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 321,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 17.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 63.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 57.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 20.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 93.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 113.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 82.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 81.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.3,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 255.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 304.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 304,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 221.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 312.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 177,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 363.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 384.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 28.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 97.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 108.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 35.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 40.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 152.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 163.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 128.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 140.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 49,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 203.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 322.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 387.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 223.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 322.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 118.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 351.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 367.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "d98fa5b5091ea3bd57c1df5531f37982a105976d",
          "message": "v0.11.1\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-12T13:20:00+01:00",
          "tree_id": "dd22a357dd113dd8c8e5fe6726ca11b9795894ea",
          "url": "https://github.com/DataLab-Platform/web/commit/d98fa5b5091ea3bd57c1df5531f37982a105976d"
        },
        "date": 1794486493870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 485.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 183.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 471.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 13.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 208.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 288,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 53,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 358.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 264.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 157,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 52.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 356.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 315.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 124.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 6.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 250.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 239.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 114.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 150,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 28.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 287.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 276.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 118.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 238.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 180.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 299.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 254.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 182.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 196.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 362.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 331.1,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 47.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 196.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 129.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 73.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 84.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 272.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 305,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 189.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 254.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 53,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 142,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 394.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 426.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 219.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 445,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 367.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 274.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 352.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 29.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 186.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 175.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 67,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 60.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 293.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 363.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 261.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 262,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 67,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 199.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 326.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 382.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 225.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 455.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 369.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 475.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 386.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "a493f6c0cd6eb70e3e1b5517d9212f457697ba08",
          "message": "v0.12.0",
          "timestamp": "2026-11-16T06:33:53+01:00",
          "tree_id": "39da2c7032e2cb9bc214c54c33d89f377cb06978",
          "url": "https://github.com/DataLab-Platform/web/commit/a493f6c0cd6eb70e3e1b5517d9212f457697ba08"
        },
        "date": 1794807687569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 425.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 25.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 148.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 407.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 18.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 173.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 255,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 28.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 288,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 287.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 111.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 88,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 36,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 329.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 280.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 115.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 110,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 23.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 266.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 245.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 79.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 19.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 151,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 43.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 264.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 277.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 230,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 176.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 364.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 284,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 196,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 188.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 344.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 352.5,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 43.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 160.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 166.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 49,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 64,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 210.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 277.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 222,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 205.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 96,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 184.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 358.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 363.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 211,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 368.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 318.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 351.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 398.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 44.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 158.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 181,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 51.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 71.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 235,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 313.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 216.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 239.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 124.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 282.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 372.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 1.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 207.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 373.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 322.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 391.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 402.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "a493f6c0cd6eb70e3e1b5517d9212f457697ba08",
          "message": "v0.12.0",
          "timestamp": "2026-11-16T06:33:53+01:00",
          "tree_id": "39da2c7032e2cb9bc214c54c33d89f377cb06978",
          "url": "https://github.com/DataLab-Platform/web/commit/a493f6c0cd6eb70e3e1b5517d9212f457697ba08"
        },
        "date": 1794807720178,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 392.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 26.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 190.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 370.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 217.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 304,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 30.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 369.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 317.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 113,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 92,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 32.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 376,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 296.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 90.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 15.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 160,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 31.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 290.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 289.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 162.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 28.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 169,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 264.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 252.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 216,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 179,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 394.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 322.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 221.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 222.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 419.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 383.1,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 47.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 198.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 205.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 53.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 69.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 276.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 333.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 218.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 233.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 74,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 144.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 285.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 460.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 232.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 480.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 324.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 505,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 434.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 42.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 125.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 140.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 38,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 44.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 283.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 298.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 263,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 248.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 78,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 209.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 364.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 387,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 251.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 372.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 352.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 494.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 549.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "320ecd88ef9569db03be594ecbd7d5c4089996b8",
          "message": "v0.12.0\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-16T07:55:40+01:00",
          "tree_id": "bdfc223e3c83c5b28962b3619a5b775e2821410f",
          "url": "https://github.com/DataLab-Platform/web/commit/320ecd88ef9569db03be594ecbd7d5c4089996b8"
        },
        "date": 1794812470795,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 340.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 20.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 112.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 322.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 17.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 78.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 105,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 26.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 174.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 204.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 89.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 58,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 22.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 313.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 248.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 111.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 93,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 18.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 210,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 192,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 88.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 25.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 235.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 233.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 210.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 157.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 261.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 248.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 192.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 177.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 296,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 261.6,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 31,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 92.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 123.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 42.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 61.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 193.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 203.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 156.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 137.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 42,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 91.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 276.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 288.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 193.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 305.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 150.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 306.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 317.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 34.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 114.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 114.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 41.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 54.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 168.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 215,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 146.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 172.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 28,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 161.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 345.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 310.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 1.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 202.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 245.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 150.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 223.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 228.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "320ecd88ef9569db03be594ecbd7d5c4089996b8",
          "message": "v0.12.0\n\nAssisted-by: Claude Opus 5.5",
          "timestamp": "2026-11-16T07:55:40+01:00",
          "tree_id": "bdfc223e3c83c5b28962b3619a5b775e2821410f",
          "url": "https://github.com/DataLab-Platform/web/commit/320ecd88ef9569db03be594ecbd7d5c4089996b8"
        },
        "date": 1794812513663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 376.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 19.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 121.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 359.9,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 141.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 211,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 296.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 227.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 142.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 89,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 21.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 285.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 194.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 111.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 5.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 80,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 27.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 266,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 199.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 71.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 15,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 28.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 242.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 252.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 218.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 203.9,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 380.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 297.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 235.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 224.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 355.2,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 343.5,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 35.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 103.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 86,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 31.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 36.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 200.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 220.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 166,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 178.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 199.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 355.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 370.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 237.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 373.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 253.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 427.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 419.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 35.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 136.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 133.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 48.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 51.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 194.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 227.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 148.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 157.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 47,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 199.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 314.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 362,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 216.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 329,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 161.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 338.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 322.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "fadfd856e26726c7f3d3a44b41566df5abc0310e",
          "message": "chore(release): publish DataLab Web 0.12.1\n\nAssisted-by: GPT-6.2 Astra",
          "timestamp": "2026-11-18T18:13:46+01:00",
          "tree_id": "da0d59aeb6f6311a233d34e6a4f104d0d859327d",
          "url": "https://github.com/DataLab-Platform/web/commit/fadfd856e26726c7f3d3a44b41566df5abc0310e"
        },
        "date": 1795022389387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 324,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 26.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 161.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 292.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 31.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 131.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 192,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 34,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 239.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 281.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 118,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 87,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 275.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 263.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 91.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 12.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 82,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 22.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 228,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 235.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 71.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 15.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 19.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 260.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 208.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 198.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 153.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 279.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 234.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 156.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 158.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 311.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 316.9,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 23.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 82.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 79.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 31,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 122.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 158.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 117.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 117.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 112.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 324,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 338.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 194.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 342.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 237.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 377.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 361.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 34.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 151.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 135.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 50.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 56.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 212.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 239.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 138.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 181.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 179,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 309.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 299,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 197.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 358.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 164,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 262.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 266.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "fadfd856e26726c7f3d3a44b41566df5abc0310e",
          "message": "chore(release): publish DataLab Web 0.12.1\n\nAssisted-by: GPT-6.2 Astra",
          "timestamp": "2026-11-18T18:13:46+01:00",
          "tree_id": "da0d59aeb6f6311a233d34e6a4f104d0d859327d",
          "url": "https://github.com/DataLab-Platform/web/commit/fadfd856e26726c7f3d3a44b41566df5abc0310e"
        },
        "date": 1795022573187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 463.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 17.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 111.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 443.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 20.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 97,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 157,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 12.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 196.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 236.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 112.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 68,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 26.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 328.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 229.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 70.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 5.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 81,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 255.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 199.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 114.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 12.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 115,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 31.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 324.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 208.3,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 128,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 121.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 246.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 235.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 160.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 166.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 234,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 278.7,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 31.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 125.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 144.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 38,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 42.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 173.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 203.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 157.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 152.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 40,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 107.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 264.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 256.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 198.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 307.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 150.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 267.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 313.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 31.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 113.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 127,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 31.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 194.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 210.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 177.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 151.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 94.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 271.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 293,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 167.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 317.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 214.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 306.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 311.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "e5fff466c10f739c3a4169bbd10dbc53c7fd4f4f",
          "message": "chore(release): publish DataLab Web 0.12.2\n\nMerge develop and prepare the 0.12.2 release.\n\nAssisted-by: GPT-6.2 Sol",
          "timestamp": "2026-11-26T05:33:05+01:00",
          "tree_id": "7a96fbc7ae76059d64c80abb21768f9ff82d3b7d",
          "url": "https://github.com/DataLab-Platform/web/commit/e5fff466c10f739c3a4169bbd10dbc53c7fd4f4f"
        },
        "date": 1795667922287,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 340.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 11.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 165.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 294,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 46.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 99,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 160,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 35.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 247.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 286.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 106.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 76,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 69.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 308.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 249.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 70.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 67,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 36.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 255.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 204.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 80.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 11.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 100,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 18.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 323.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 242.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 240.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 193.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 316.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 257.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 238.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 239.6,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 327.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 320,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 32.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 73.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 77.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 36.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 150.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 172.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 131.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 120.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 199.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 293.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 361.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.2,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 227.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 335.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 133.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 317.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 357.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 102.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 1.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 34.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 40.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 138.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 167.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 135.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 144.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 64,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 217.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 296.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 350.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 226.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 304.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 178.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 358.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 443.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "e5fff466c10f739c3a4169bbd10dbc53c7fd4f4f",
          "message": "chore(release): publish DataLab Web 0.12.2\n\nMerge develop and prepare the 0.12.2 release.\n\nAssisted-by: GPT-6.2 Sol",
          "timestamp": "2026-11-26T05:33:05+01:00",
          "tree_id": "7a96fbc7ae76059d64c80abb21768f9ff82d3b7d",
          "url": "https://github.com/DataLab-Platform/web/commit/e5fff466c10f739c3a4169bbd10dbc53c7fd4f4f"
        },
        "date": 1795668205932,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 361.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 16.6,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 112.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 347.3,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 14.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 134.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 183,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 19.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 252.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 193.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 101.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 22.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 312.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 260,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 73.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 7.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 256.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 200.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 52.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 13.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 21.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 260.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 215.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 172.1,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 130,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 77.9,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 250.2,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 245.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 163.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 134.3,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 296.4,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 280.1,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 29.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 82.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 77,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 43.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 181.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 166.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 144.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 158,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 46,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 97.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 306,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 311.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 227.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 298.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 200.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 301.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 255.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 123.8,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 116.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 36.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 44.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 172.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 193.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 156.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 168.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 45,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 128.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 271.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 272.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 167.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 281.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 207.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 240.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 263.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "0bce1ca5a0604d4d1e6c0e15c3ad0dbe689f6d41",
          "message": "chore(release): publish DataLab Web 0.13.0\n\nPublish only versioned changelog sections in the release snapshot.\n\nAssisted-by: GPT-6.1 Sol",
          "timestamp": "2026-12-07T19:11:15+01:00",
          "tree_id": "a58ef6f3834587e71c33482e58a61d7f03bc5068",
          "url": "https://github.com/DataLab-Platform/web/commit/0bce1ca5a0604d4d1e6c0e15c3ad0dbe689f6d41"
        },
        "date": 1796667555652,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 676,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 19.5,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 124.4,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 649.1,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 26.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 74.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 120,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 20.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 195.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 200.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 79.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 89,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 32.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 328.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 206.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 103.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 84,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 200.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 182.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 64.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 13.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 113,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 21.1,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 244.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 243.4,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 143.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 115.7,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 78,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 243.8,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 284.9,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 171.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 168,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 272.7,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 251.4,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 29.6,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 81.7,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 75.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 0.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 26.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 43.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 173.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 215,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 139.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 121.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 124.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 286.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 281.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 168.3,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 332.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 141.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 233.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 266.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 129.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 133.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 42.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 51.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 193.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 204.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 186.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 156.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 128.1,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 249.4,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 264.4,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 185.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 285.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 143.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 233.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 308,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "committer": {
            "email": "1311787+PierreRaybaut@users.noreply.github.com",
            "name": "Pierre Raybaut",
            "username": "PierreRaybaut"
          },
          "distinct": true,
          "id": "0bce1ca5a0604d4d1e6c0e15c3ad0dbe689f6d41",
          "message": "chore(release): publish DataLab Web 0.13.0\n\nPublish only versioned changelog sections in the release snapshot.\n\nAssisted-by: GPT-6.1 Sol",
          "timestamp": "2026-12-07T19:11:15+01:00",
          "tree_id": "a58ef6f3834587e71c33482e58a61d7f03bc5068",
          "url": "https://github.com/DataLab-Platform/web/commit/0bce1ca5a0604d4d1e6c0e15c3ad0dbe689f6d41"
        },
        "date": 1796667613752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "image_perf · multi-select → grid",
            "value": 725.8,
            "unit": "ms"
          },
          {
            "name": "image_perf · getImagesData (×4)",
            "value": 17.7,
            "unit": "ms"
          },
          {
            "name": "image_perf · single Plotly render",
            "value": 116,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid React commit",
            "value": 719.2,
            "unit": "ms"
          },
          {
            "name": "image_perf · grid canvas paint",
            "value": 6.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [10000 pts]",
            "value": 152.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [10000 pts]",
            "value": 243,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [10000 pts]",
            "value": 30.9,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [10000 pts]",
            "value": 257.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [10000 pts]",
            "value": 204,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [100000 pts]",
            "value": 130,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [100000 pts]",
            "value": 107,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [100000 pts]",
            "value": 32.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [100000 pts]",
            "value": 317,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [100000 pts]",
            "value": 233.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [500000 pts]",
            "value": 87.5,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [500000 pts]",
            "value": 19.3,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [500000 pts]",
            "value": 126,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [500000 pts]",
            "value": 14.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [500000 pts]",
            "value": 252.8,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [500000 pts]",
            "value": 216.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · select → visible [1000000 pts]",
            "value": 75.2,
            "unit": "ms"
          },
          {
            "name": "signal_perf · binary fetch median [1000000 pts]",
            "value": 11.7,
            "unit": "ms"
          },
          {
            "name": "signal_perf · longest task [1000000 pts]",
            "value": 131,
            "unit": "ms"
          },
          {
            "name": "signal_perf · hover [1000000 pts]",
            "value": 21.4,
            "unit": "ms"
          },
          {
            "name": "signal_perf · pan [1000000 pts]",
            "value": 300.6,
            "unit": "ms"
          },
          {
            "name": "signal_perf · zoom [1000000 pts]",
            "value": 244.5,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [1024² ×16 float64]",
            "value": 119.1,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [1024² ×16 float64]",
            "value": 228.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [1024² ×16 float64]",
            "value": 172.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · ram Δheap [2048² ×8 float64]",
            "value": 78,
            "unit": "MiB"
          },
          {
            "name": "opfs_storage · disk add [2048² ×8 float64]",
            "value": 340.6,
            "unit": "ms"
          },
          {
            "name": "opfs_storage · disk read [2048² ×8 float64]",
            "value": 300.8,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [1024² ×16 float64]",
            "value": 246.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [1024² ×16 float64]",
            "value": 237.1,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · async add [2048² ×8 float64]",
            "value": 331.5,
            "unit": "ms"
          },
          {
            "name": "opfs_worker · sync add [2048² ×8 float64]",
            "value": 329.8,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/ram]",
            "value": 28,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/ram]",
            "value": 137.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/ram]",
            "value": 143.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/ram]",
            "value": 1.1,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/ram]",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/ram]",
            "value": 54,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/ram]",
            "value": 187.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/ram]",
            "value": 239.4,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/ram]",
            "value": 186.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/ram]",
            "value": 174.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick main/ram]",
            "value": 0.7,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick main/ram]",
            "value": 42,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick main/disk]",
            "value": 207,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick main/disk]",
            "value": 331.3,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick main/disk]",
            "value": 365.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick main/disk]",
            "value": 0.6,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick main/disk]",
            "value": 246.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick main/disk]",
            "value": 388,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick main/disk]",
            "value": 252,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick main/disk]",
            "value": 316.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick main/disk]",
            "value": 314.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick main/disk]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/ram]",
            "value": 44.9,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/ram]",
            "value": 142.5,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/ram]",
            "value": 148.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/ram]",
            "value": 0.5,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/ram]",
            "value": 42.7,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/ram]",
            "value": 52.2,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/ram]",
            "value": 206.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/ram]",
            "value": 238.1,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/ram]",
            "value": 195.6,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/ram]",
            "value": 184.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/ram]",
            "value": 0,
            "unit": "MiB"
          },
          {
            "name": "provenance · ledger.describe-last [quick worker/ram]",
            "value": 2,
            "unit": "ms"
          },
          {
            "name": "provenance · ledger.replay-list [quick worker/ram]",
            "value": 49,
            "unit": "ms"
          },
          {
            "name": "provenance · process.gaussian_filter [quick worker/disk]",
            "value": 181,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.save [quick worker/disk]",
            "value": 343.2,
            "unit": "ms"
          },
          {
            "name": "provenance · workspace.reopen [quick worker/disk]",
            "value": 357.3,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.describe [quick worker/disk]",
            "value": 0.9,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.check-data [quick worker/disk]",
            "value": 0.8,
            "unit": "ms"
          },
          {
            "name": "provenance · consult.verify [quick worker/disk]",
            "value": 245.8,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.export [quick worker/disk]",
            "value": 421.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.inspect [quick worker/disk]",
            "value": 254.9,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-over-current [quick worker/disk]",
            "value": 431.7,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty [quick worker/disk]",
            "value": 406.5,
            "unit": "ms"
          },
          {
            "name": "provenance · capsule.open-empty Δheap [quick worker/disk]",
            "value": 0,
            "unit": "MiB"
          }
        ]
      }
    ]
  }
}