
init:
    nix-shell -p nodejs_24 pnpm

run:
    pnpm build
    pnpm start

dev:
    find src | entr -spz 'pnpm build; pnpm start'
