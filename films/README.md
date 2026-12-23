# films/

One folder per film, `films/<slug>/`: `brief.md` (gate score and package), `research/`, `claims.csv`, `treatment.md`,
`script/` (`screenplay.md`, `vo.txt`, `terms.txt`, `blocks_performance.md`), `vo/timing.json`, `remotion/` (registered in
`src/Root.tsx` in its own `<Folder>`), `sound/`, `media_manifest.csv`, `review/`, `youtube/`. Large media lives in
`assets/` (gitignored) and in the channel's Drive folder under `<slug>/`.

`claims.csv` header: `id,claim,place,as_of,on_screen,timecode,status,source_url,source_quote,note`

## `STATUS.md`: the resume point
```markdown
# <title>: status
**Now:** step K, <what>. **Next action:** <one line a fresh session can act on>.
**Running:** <job and review ids, or "nothing">. **Waiting for the owner:** <question, or "nothing">.

- [ ] 1 Topic gate                       - [ ] 6 Fact, fairness and audience reviews
- [ ] 2 Package (OWNER)                  - [ ] 7 Voice
- [ ] 3 Research and claims              - [ ] 8 Build
- [ ] 4 Treatment                        - [ ] 9 720p cut and panel (OWNER)
- [ ] 5 Script                           - [ ] 10 Master, package, release, reads

## Log
<newest first: what was made, what passed, the numbers that matter>
```
