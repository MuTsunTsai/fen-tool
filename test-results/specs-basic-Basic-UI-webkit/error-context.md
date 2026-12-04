# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\basic.spec.ts >> Basic UI
- Location: e2e\specs\basic.spec.ts:7:1

# Error details

```
Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-1-webkit-win32.png, writing actual.
```

```
Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-2-webkit-win32.png, writing actual.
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
          - img [ref=e93] [cursor=pointer]
        - menu [ref=e94] [cursor=pointer]
    - generic [ref=e95]:
      - list [ref=e97]:
        - listitem [ref=e98] [cursor=pointer]:
          - generic "Edit" [ref=e99]: 
        - listitem [ref=e101] [cursor=pointer]:
          - generic "Project" [ref=e102]: 
        - listitem [ref=e104] [cursor=pointer]:
          - generic "Options" [ref=e105]: 
        - listitem [ref=e107] [cursor=pointer]:
          - generic "Compute" [ref=e108]: 
        - listitem [ref=e110] [cursor=pointer]:
          - generic "Play" [ref=e111]: 
        - listitem [ref=e113] [cursor=pointer]:
          - generic "Database" [ref=e114]:
            - text: 
            - generic [ref=e115]: DB
        - listitem [ref=e116] [cursor=pointer]:
          - generic "API" [ref=e117]: 
      - generic [ref=e119]:
        - generic [ref=e120]:
          - generic [ref=e121]:
            - generic [ref=e122]:
              - button " Empty board" [ref=e123] [cursor=pointer]:
                - generic [ref=e124]: 
                - text: Empty board
              - button " Starting position" [ref=e125] [cursor=pointer]:
                - generic [ref=e126]: 
                - text: Starting position
            - generic [ref=e127]:
              - button "" [ref=e128] [cursor=pointer]
              - button "" [ref=e130] [cursor=pointer]
              - button "" [ref=e132] [cursor=pointer]
              - button "" [ref=e134] [cursor=pointer]
            - generic [ref=e136]:
              - button "" [ref=e137] [cursor=pointer]
              - button "" [ref=e139] [cursor=pointer]
              - button "" [ref=e141] [cursor=pointer]
              - button "" [ref=e143] [cursor=pointer]
            - generic [ref=e145]:
              - button "" [ref=e146] [cursor=pointer]
              - button "" [ref=e148] [cursor=pointer]
              - button "" [ref=e150] [cursor=pointer]
            - generic [ref=e152]:
              - button "  " [ref=e153] [cursor=pointer]:
                - generic [ref=e154]: 
                - generic [ref=e155]: 
                - generic [ref=e156]: 
              - button "A  a" [ref=e157] [cursor=pointer]:
                - text: A
                - generic [ref=e158]: 
                - text: a
              - button "S  N" [ref=e159] [cursor=pointer]:
                - text: S
                - generic [ref=e160]: 
                - text: "N"
          - generic [ref=e161]:
            - generic [ref=e162]:
              - button " Copy image" [ref=e163] [cursor=pointer]:
                - generic [ref=e164]: 
                - text: Copy image
              - button " Create image URL" [ref=e165] [cursor=pointer]:
                - generic [ref=e166]: 
                - text: Create image URL
            - link " Save image" [ref=e168] [cursor=pointer]:
              - /url: blob:http://localhost:3000/7656b185-e070-4f82-9baa-bc8d49cd28a6
              - generic [ref=e169]: 
              - text: Save image
          - generic [ref=e172]:
            - switch "Split window" [ref=e173] [cursor=pointer]
            - generic [ref=e174] [cursor=pointer]: Split window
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
    - separator [ref=e175]
    - generic [ref=e176]:
      - generic [ref=e177]:
        - generic [ref=e178]:
          - text: For more information and API, see
          - link "README" [ref=e179]:
            - /url: https://github.com/MuTsunTsai/fen-tool
          - text: .
        - generic [ref=e180]: Copyright © 2023-2026 Mu-Tsun Tsai
      - link [ref=e182]:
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
     |  ^ Error: A snapshot doesn't exist at C:\Users\Donald\Documents\Projects\chess\fen-tool\e2e\specs\basic.spec.ts-snapshots\Basic-UI-2-webkit-win32.png, writing actual.
  15 | });
  16 | 
```