rush-monorepo-demo/
├── rush.json                    # Rush 总配置
├── package.json                 # 根（几乎空）
├── .gitignore
├── common/
│   ├── config/
│   │   └── rush/
│   │       ├── pnpm-lock.yaml   # 统一锁文件（rush install 后生成）
│   │       ├── .npmrc           # pnpm 配置
│   │       └── command-line.json # 可选：自定义命令
│   └── temp/                    # 构建缓存（自动生成）
├── packages/
│   ├── utils/
│   │   ├── package.json
│   │   ├── src/index.ts
│   │   └── tsconfig.json
│   ├── apis/
│   │   ├── package.json
│   │   ├── src/index.ts
│   │   └── tsconfig.json
│   └── web/
│       ├── package.json
│       ├── src/main.ts
│       └── vite.config.ts
└── README.md