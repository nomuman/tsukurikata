# Contributing · 参加する

A good change helps someone notice something new the next time they encounter the same scene. Contributions in Japanese and English are welcome.

1. Try a short observation with the current skill. Use a fictional or anonymized example.
2. Change the smallest relevant piece. Keep the main workflow in [SKILL.md](skills/tsukurikata/SKILL.md) and new examples or lenses in [references](skills/tsukurikata/references).
3. Check the affected [scenarios](evals/cases.md). For a new creative method, show how it works on two unrelated subjects.
4. In the pull request, include your prompt, a short before-and-after excerpt, and what you noticed. Keep the two READMEs in sync if you change a command.

From the repository root, check that the CLI finds one skill.

```sh
npx skills add . --list
```

For changes to [the map](examples/walk.html), run `node --test tests/walk.cjs` from the repository root with Playwright, Chromium and WebKit installed. The map itself needs only a browser.

## 日本語での提案も歓迎します

日常の一場面を選び、変更前と変更後で「次に同じ場面に出会ったとき、何に気づけそうか」を比べてください。新しい作り方を提案するときは、離れた二つの題材で試してみてください。

Issue や PR には、匿名化した観察と短い出力例だけを載せてください。個人の発想帖、会話履歴、住所、第三者が写った写真は含めないでください。
