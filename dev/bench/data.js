window.BENCHMARK_DATA = {
  "lastUpdate": 1798350995729,
  "repoUrl": "https://github.com/SeanZ/dsh-tavern",
  "entries": {
    "Mobile Web Benchmark (4x CPU)": [
      {
        "commit": {
          "author": {
            "email": "1041958497@qq.com",
            "name": "flizzywine",
            "username": "flizzywine"
          },
          "committer": {
            "email": "1041958497@qq.com",
            "name": "flizzywine",
            "username": "flizzywine"
          },
          "distinct": true,
          "id": "cef8e50176fda5c427e5e0f41dee2a21328d893c",
          "message": "feat: 内置白手套并仅在插件面板管理新局默认和本局开关\n\n基于 flizzywine/dsh-tavern-white-glove@ef80a6e 适配，沿用原包名和上游 LICENSE。默认加载，未配置时关闭接管。面板复用酒馆的新局快照和单局覆盖，避免独立版的第二套默认值。保存和恢复会话模板不再改写白手套开关。",
          "timestamp": "2026-12-27T13:34:41+08:00",
          "tree_id": "aa6b7d4107e4d44d0f7db522b20fe926dfe41138",
          "url": "https://github.com/SeanZ/dsh-tavern/commit/cef8e50176fda5c427e5e0f41dee2a21328d893c"
        },
        "date": 1798350995161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Mobile Web FCP (4x CPU)",
            "value": 372,
            "unit": "ms",
            "extra": "min=352, max=376, runs=3"
          },
          {
            "name": "Submit to Settled Reply TBT",
            "value": 1762,
            "unit": "ms",
            "extra": "min=1730, max=1808, runs=3"
          },
          {
            "name": "Submit to Settled Reply Max Long Task",
            "value": 351,
            "unit": "ms",
            "extra": "min=343, max=363, runs=3"
          },
          {
            "name": "Mobile Scroll Frame Time P95",
            "value": 16.8,
            "unit": "ms",
            "extra": "min=16.8, max=16.8, runs=3"
          },
          {
            "name": "JS Heap Used Peak",
            "value": 68.84,
            "unit": "MB",
            "extra": "min=68.41, max=69.59, runs=3"
          }
        ]
      }
    ]
  }
}