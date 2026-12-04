# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\basic.spec.ts >> Basic UI
- Location: e2e\specs\basic.spec.ts:7:1

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-1-firefox-win32.png, writing actual.
```

```
Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-2-firefox-win32.png, writing actual.
```

# Page snapshot

```yaml
- main [ref=e4]:
  - generic [ref=e5]:
    - generic [ref=e7]:
      - textbox "Enter FEN here" [ref=e9]: 8/8/8/8/8/8/8/8
      - generic [ref=e10]:
        - generic [ref=e11]: (0+0)
        - generic [ref=e12]:
          - button "" [ref=e13] [cursor=pointer]
          - button "" [ref=e15] [cursor=pointer]
    - generic [ref=e19]:
      - generic [ref=e23]:
        - textbox [ref=e24]
        - textbox [ref=e25]
        - textbox [ref=e26]
        - textbox [ref=e27]
        - textbox [ref=e28]
        - textbox [ref=e29]
        - textbox [ref=e30]
        - textbox [ref=e31]
        - textbox [ref=e32]
        - textbox [ref=e33]
        - textbox [ref=e34]
        - textbox [ref=e35]
        - textbox [ref=e36]
        - textbox [ref=e37]
        - textbox [ref=e38]
        - textbox [ref=e39]
        - textbox [ref=e40]
        - textbox [ref=e41]
        - textbox [ref=e42]
        - textbox [ref=e43]
        - textbox [ref=e44]
        - textbox [ref=e45]
        - textbox [ref=e46]
        - textbox [ref=e47]
        - textbox [ref=e48]
        - textbox [ref=e49]
        - textbox [ref=e50]
        - textbox [ref=e51]
        - textbox [ref=e52]
        - textbox [ref=e53]
        - textbox [ref=e54]
        - textbox [ref=e55]
        - textbox [ref=e56]
        - textbox [ref=e57]
        - textbox [ref=e58]
        - textbox [ref=e59]
        - textbox [ref=e60]
        - textbox [ref=e61]
        - textbox [ref=e62]
        - textbox [ref=e63]
        - textbox [ref=e64]
        - textbox [ref=e65]
        - textbox [ref=e66]
        - textbox [ref=e67]
        - textbox [ref=e68]
        - textbox [ref=e69]
        - textbox [ref=e70]
        - textbox [ref=e71]
        - textbox [ref=e72]
        - textbox [ref=e73]
        - textbox [ref=e74]
        - textbox [ref=e75]
        - textbox [ref=e76]
        - textbox [ref=e77]
        - textbox [ref=e78]
        - textbox [ref=e79]
        - textbox [ref=e80]
        - textbox [ref=e81]
        - textbox [ref=e82]
        - textbox [ref=e83]
        - textbox [ref=e84]
        - textbox [ref=e85]
        - textbox [ref=e86]
        - textbox [ref=e87]
      - generic [ref=e88]:
        - application [ref=e89]:
          - generic [ref=e91]: 
          - img [ref=e94] [cursor=pointer]
        - menu [ref=e95] [cursor=pointer]
    - generic [ref=e96]:
      - list [ref=e98]:
        - listitem [ref=e99] [cursor=pointer]:
          - generic "Edit" [ref=e100]: 
        - listitem [ref=e102] [cursor=pointer]:
          - generic "Project" [ref=e103]: 
        - listitem [ref=e105] [cursor=pointer]:
          - generic "Options" [ref=e106]: 
        - listitem [ref=e108] [cursor=pointer]:
          - generic "Compute" [ref=e109]: 
        - listitem [ref=e111] [cursor=pointer]:
          - generic "Play" [ref=e112]: 
        - listitem [ref=e114] [cursor=pointer]:
          - generic "Database" [ref=e115]:
            - text: 
            - generic [ref=e116]: DB
        - listitem [ref=e117] [cursor=pointer]:
          - generic "API" [ref=e118]: 
      - generic [ref=e120]:
        - generic [ref=e121]:
          - generic [ref=e122]:
            - generic [ref=e123]:
              - button " Empty board" [ref=e124] [cursor=pointer]:
                - generic [ref=e125]: 
                - text: Empty board
              - button " Starting position" [ref=e126] [cursor=pointer]:
                - generic [ref=e127]: 
                - text: Starting position
            - generic [ref=e128]:
              - button "" [ref=e129] [cursor=pointer]
              - button "" [ref=e131] [cursor=pointer]
              - button "" [ref=e133] [cursor=pointer]
              - button "" [ref=e135] [cursor=pointer]
            - generic [ref=e137]:
              - button "" [ref=e138] [cursor=pointer]
              - button "" [ref=e140] [cursor=pointer]
              - button "" [ref=e142] [cursor=pointer]
              - button "" [ref=e144] [cursor=pointer]
            - generic [ref=e146]:
              - button "" [ref=e147] [cursor=pointer]
              - button "" [ref=e149] [cursor=pointer]
              - button "" [ref=e151] [cursor=pointer]
            - generic [ref=e153]:
              - button "  " [ref=e154] [cursor=pointer]:
                - generic [ref=e155]: 
                - generic [ref=e156]: 
                - generic [ref=e157]: 
              - button "A  a" [ref=e158] [cursor=pointer]:
                - text: A
                - generic [ref=e159]: 
                - text: a
              - button "S  N" [ref=e160] [cursor=pointer]:
                - text: S
                - generic [ref=e161]: 
                - text: "N"
          - generic [ref=e162]:
            - generic [ref=e163]:
              - button " Copy image" [ref=e164] [cursor=pointer]:
                - generic [ref=e165]: 
                - text: Copy image
              - button " Create image URL" [ref=e166] [cursor=pointer]:
                - generic [ref=e167]: 
                - text: Create image URL
            - link " Save image" [ref=e169] [cursor=pointer]:
              - /url: blob:http://localhost:3000/898c669f-69f6-4237-91e4-9b36e75b8ff5
              - generic [ref=e170]: 
              - text: Save image
          - generic [ref=e173]:
            - switch "Split window" [ref=e174] [cursor=pointer]
            - generic [ref=e175] [cursor=pointer]: Split window
        - option "1Echecs" [selected]
        - option "Alpha"
        - option "Good Companion"
        - option "Kilfiger"
        - option "Merida"
        - option "MPChess"
        - option "Skak"
        - option "26px"
        - option "32px"
        - option "38px"
        - option "44px" [selected]
        - option "Default" [selected]
        - option "Gray"
        - option "Green"
        - option "Classic"
        - option "Normal" [selected]
        - option "Inverted"
        - option "Uncolored"
        - option "Normal" [selected]
        - option "Allow passing move"
        - option "Retro"
    - separator [ref=e176]
    - generic [ref=e177]:
      - generic [ref=e178]:
        - generic [ref=e179]:
          - text: For more information and API, see
          - link "README" [ref=e180] [cursor=pointer]:
            - /url: https://github.com/MuTsunTsai/fen-tool
          - text: .
        - generic [ref=e181]: Copyright © 2023-2026 Mu-Tsun Tsai
      - link [ref=e183] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/mutsuntsai
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test.beforeEach(async ({ page }) => {
  4  | 	await page.goto("/");
  5  | });
  6  | 
  7  | test("Basic UI", async ({ page }) => {
  8  | 	await expect(page).toHaveTitle(/FEN Tool/);
  9  | 	const cnvMain = page.getByRole("application");
  10 | 	await expect(cnvMain).toBeInViewport();
  11 | 	await expect(cnvMain).toHaveScreenshot();
  12 | 	const cnvTemplate = page.getByRole("menu");
  13 | 	await expect(cnvTemplate).toBeInViewport();
> 14 | 	await expect(cnvTemplate).toHaveScreenshot();
     |  ^ Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-2-firefox-win32.png, writing actual.
  15 | });
  16 | 
```