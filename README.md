# The Itemized Bill

*Every charge, line by line.*

![banner](assets/brand/banner_2560x1440.jpg)

The films, tools and rules behind the YouTube channel `@theitemizedbill`. Each film takes one bill ordinary households pay
and follows every dollar: who gets it, which rule allows it, and what you can check on your own bill.

- Rules for every session: [`CLAUDE.md`](CLAUDE.md)
- How-tos and the reason behind each rule: [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md)

```bash
npm ci                                                       # Remotion 4.0.534, React 19
npx tsc --noEmit                                             # typecheck
node scripts/stills.mjs out ChannelSting:180 EngineCheck:140 # look at the toolkit
npm run brand                                                # rebuild tokens, logo, profile picture and banner
```

The repo was rebuilt on 23 DEC 2026. The earlier engineering films and their code are in the history at commit `bca2ea1`.
