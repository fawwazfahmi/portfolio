import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StructuredData, breadcrumbSchema } from '~/components/StructuredData'
import FadeIn from "~/components/FadeIn";
import SectionHeader from "~/components/SectionHeader";
import AsciiFrame from "~/components/AsciiFrame";
import { usesData, getLocalizedUsesCategory } from "~/lib/uses";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/uses")({
    head: () => {
        const { meta } = seo({
            title: "Uses | Fawwaz Fahmi",
            description: "Discover the tools, software, and hardware I use for web and mobile development - from IDEs to productivity apps.",
            keywords: "developer tools, development setup, coding tools, software stack, developer uses",
            url: "/uses",
        });
        return {
            meta,
            links: [canonicalLink("/uses")],
        };
    },
    component: Uses,
});

const multiMonitorAscii = `
        .----------------------------.  .----------------------------.  .----------------------------.
       /    ________________________  \\/    ________________________  \\/    ________________________  \\
      |   /                         \\  |   /                         \\  |   /                         \\  |
      |  |  user@dev:~$ npm run dev  | |  |    ┌──────────────────┐   | |  |  ♫  N O W   P L A Y I N G | |
      |  |  > Starting server...     | |  |    │   ◇  Figma       │   | |  |  ────────────────────────| |
      |  |  > Ready on port 3000     | |  |    │   ◇  VS Code     │   | |  |  Artist: Lo-Fi Beats    | |
      |  |  > Compiling...           | |  |    │   ◇  Terminal    │   | |  |  ▶ advancement.mp3      | |
      |  |  █                        | |  |    └──────────────────┘   | |  |  ━━━━━━━━●━━━━  03:42   | |
      |   \\________________________ /  |   \\________________________ /  |   \\________________________ /  |
      |          [  DELL  ]            |          [  DELL  ]            |          [  DELL  ]            |
       \\____________________________/   \\____________________________/   \\____________________________/
              |              |                 |              |                 |              |
              |______________|                 |______________|                 |______________|
                    |__|                             |__|                             |__|

    ════════════════════════════════════════════════════════════════════════════════════════════════════
       ┌────────────────────────────────────────────────────────────────────────────────────────────┐
       │  [Esc]  [F1][F2][F3][F4]  [F5][F6][F7][F8]  [F9][F10][F11][F12]   [  ]  [  ]  [  ]        │
       │  [\`] [1][2][3][4][5][6][7][8][9][0][-][=][  Bksp  ]    [Ins][Hm][PU]    [NL][ /][ *][ -] │
       │  [Tab ][Q][W][E][R][T][Y][U][I][O][P][{][}][ \\ ]       [Del][En][PD]    [ 7][ 8][ 9][ +] │
       │  [Caps ][A][S][D][F][G][H][J][K][L][;]['][  Enter  ]                    [ 4][ 5][ 6]│   │ │
       │  [ Shift  ][Z][X][C][V][B][N][M][,][.][/][ Shift  ]        [↑]          [ 1][ 2][ 3]│Ent│ │
       │  [Ctl][Win][Alt][        Space        ][Alt][Fn][  ][Ctl]  [←][↓][→]    [   0  ][  .]└───┘ │
       └────────────────────────────────────────────────────────────────────────────────────────────┘
`;

function Uses() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <div className="min-h-screen bg-background text-foreground">

        <StructuredData

          data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Uses', url: '/uses' }])}

        />
            <div className="px-6 lg:px-[20vw] py-16">
                <SectionHeader
                    title={t("section.uses")}
                    ascii={`╔══════════╗\n║ SYSTEM.v5║\n╚══════════╝`}
                />

                {/* Multi-Monitor ASCII Art */}
                <FadeIn className="mb-16">
                    <div className="flex justify-center overflow-x-auto">
                        <pre className="font-mono text-[6px] lg:text-[8px] xl:text-[10px] leading-tight text-pink-500/40 select-none hidden lg:block whitespace-pre">
                            {multiMonitorAscii}
                        </pre>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl">
                    {usesData.map((category, idx) => {
                        const localized = getLocalizedUsesCategory(category, language);
                        return (
                            <FadeIn key={localized.title} index={idx} direction="left">
                                <AsciiFrame title={localized.title} tint={idx} className="bg-background">
                                    <ul className="p-8 space-y-4 font-mono">
                                        {localized.items.map((item, i) => (
                                            <li key={i} className="flex gap-4 text-sm group">
                                                <span className="text-pink-500 font-bold group-hover:animate-blink group-active:animate-blink">{">"}</span>
                                                <span className="text-muted-foreground group-hover:text-foreground group-active:text-foreground transition-colors duration-[250ms]">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </AsciiFrame>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
