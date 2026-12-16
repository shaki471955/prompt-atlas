import { describe, it, expect } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import {
  damerauLevenshtein,
  isFuzzyTokenMatch,
  matchNaturalLanguageIntent,
  normalizeVietnamese,
} from '../intentMatcher';

describe('intentMatcher (Vietnamese diacritics, typo tolerance & messy-input routing)', () => {
  it('normalizes Vietnamese diacritics and đ/Đ accurately', () => {
    expect(normalizeVietnamese('Tối ưu Truy vấn SQL & Đặt lịch!')).toBe(
      'toi uu truy van sql dat lich'
    );
    expect(normalizeVietnamese('Đạo diễn Giao diện Studio')).toBe(
      'dao dien giao dien studio'
    );
  });

  it('computes Damerau-Levenshtein distance with adjacent transposition cost = 1', () => {
    expect(damerauLevenshtein('phnog', 'phong')).toBe(1);
    expect(damerauLevenshtein('refctor', 'refactor')).toBe(1);
    expect(damerauLevenshtein('terrafom', 'terraform')).toBe(1);
    expect(damerauLevenshtein('maketing', 'marketing')).toBe(1);
  });

  it('matches prefixes and mild typos while rejecting random strings', () => {
    expect(isFuzzyTokenMatch('terrafom', 'terraform').matched).toBe(true);
    expect(isFuzzyTokenMatch('refctor', 'refactor').matched).toBe(true);
    expect(isFuzzyTokenMatch('zzzxxyy', 'terraform').matched).toBe(false);
    expect(isFuzzyTokenMatch('book', 'cook').matched).toBe(false);
  });

  it('routes diacritic-free Vietnamese queries to the right domain prompts', () => {
    const sqlRes = matchNaturalLanguageIntent('toi uu sql', SEED_PROMPTS);
    expect(sqlRes.matches.length).toBeGreaterThan(0);
    expect(
      sqlRes.matches.some(
        (m) =>
          m.prompt.id === 'sql-query-turbo' ||
          m.prompt.id === 'data-sql-datamart-kpi-architect'
      )
    ).toBe(true);

    const legalRes = matchNaturalLanguageIntent(
      'kiem toan hop dong nda',
      SEED_PROMPTS
    );
    expect(
      legalRes.matches.some(
        (m) => m.prompt.id === 'legal-nda-contract-risk-review'
      )
    ).toBe(true);

    const pitchRes = matchNaturalLanguageIntent(
      'lam slide goi von',
      SEED_PROMPTS
    );
    expect(
      pitchRes.matches.some(
        (m) => m.prompt.id === 'executive-pitch-deck-architect'
      )
    ).toBe(true);
  });

  it('handles messy, sloppy, unstructured, and typo-ridden requests', () => {
    const reactLag = matchNaturalLanguageIntent(
      'code react lag qua khong biet sua o dau',
      SEED_PROMPTS
    );
    expect(reactLag.confidence).toBe('high');
    expect(
      reactLag.matches.some(
        (m) =>
          m.prompt.id === 'root-cause-debugger' ||
          m.prompt.id === 'clean-refactor-surgeon'
      )
    ).toBe(true);

    const aiSlopText = matchNaturalLanguageIntent(
      'viet lai bai blog nghe do bi mui ai',
      SEED_PROMPTS
    );
    expect(aiSlopText.matches[0]?.prompt.id).toBe('humanizer-de-ai-editor');

    const messyNotes = matchNaturalLanguageIntent(
      'ghi am cuoc hop roi tung len nho viet lai thanh ke hoach',
      SEED_PROMPTS
    );
    expect(
      messyNotes.matches.some(
        (m) =>
          m.prompt.id === 'messy-notes-to-pro-spec' ||
          m.prompt.id === 'meeting-transcript-to-raci'
      )
    ).toBe(true);

    const decision = matchNaturalLanguageIntent(
      'phan van chon microservices hay monolith',
      SEED_PROMPTS
    );
    expect(
      decision.matches.some(
        (m) =>
          m.prompt.id === 'universal-decision-matrix-engine' ||
          m.prompt.id === 'council-of-experts-debate'
      )
    ).toBe(true);

    const typoQuery = matchNaturalLanguageIntent(
      'phnog van refctor maketing',
      SEED_PROMPTS
    );
    expect(typoQuery.matches.length).toBeGreaterThan(0);
    expect(typoQuery.detectedIntents.length).toBeGreaterThan(0);
  });

  it('routes Batch 2 real-world Vietnamese natural-language requests into top 3 results', () => {
    const batch2Cases: Array<[string, string]> = [
      ['cong thuc excel tinh tong bo don huy', 'google-sheets-excel-formula-wizard'],
      ['viet bao gia freelance chong phat sinh', 'freelance-agency-proposal-closer'],
      ['thuong luong luong offer moi', 'salary-offer-negotiation-coach'],
      ['dich tieng anh sang tieng viet tu nhien', 'vn-en-bilingual-transcreation-editor'],
      ['viet regex kiem tra so dien thoai', 'regex-cron-shell-oneliner-smith'],
      ['lap lich trinh du lich da nang 3 ngay', 'personal-travel-event-logistics-planner'],
    ];

    for (const [query, expectedId] of batch2Cases) {
      const res = matchNaturalLanguageIntent(query, SEED_PROMPTS);
      const top3Ids = res.matches.slice(0, 3).map((m) => m.prompt.id);
      expect(top3Ids, `Query "${query}" should include ${expectedId} in top 3 (got ${top3Ids.join(', ')})`).toContain(expectedId);
    }
  });

  it('returns empty matches for completely nonexistent nonsense tokens', () => {
    const res = matchNaturalLanguageIntent(
      'zzzxxyy_nonexistent_token_999',
      SEED_PROMPTS
    );
    expect(res.matches).toEqual([]);
  });

  it('routes v3.0 e-commerce, systems, BI/RAG, admin, study and wellness queries accurately across 510 prompts', () => {
    const cases: Array<{ query: string; expectedIds: string[] }> = [
      {
        query: 'tinh gia ban shopee tru phi san lo lai',
        expectedIds: ['marketplace-unit-margin-fee-calculator', 'shopee-tiktok-seo-product-listing'],
      },
      {
        query: 'rust tokio async deadlock worker pool',
        expectedIds: ['rust-tokio-async-concurrency-architect', 'go-worker-pool-graceful-shutdown'],
      },
      {
        query: 'toi uu dax power bi cham ga4 tracking',
        expectedIds: ['powerbi-dax-measure-optimizer', 'ga4-gtm-event-tracking-plan'],
      },
      {
        query: 'xay dung langgraph multi agent voi hybrid rag rerank',
        expectedIds: ['langgraph-stateful-multiagent-orchestrator', 'hybrid-rag-bm25-rerank-pipeline'],
      },
      {
        query: 'soan cong van va ra soat hop dong thue nha mat bang',
        expectedIds: ['vietnamese-formal-official-dispatch', 'lease-rental-contract-check', 'commercial-lease-negotiation-checklist'],
      },
      {
        query: 'luyen viet ielts task 2 va tieng nhat jlpt keigo',
        expectedIds: ['ielts-writing-task2-band-coach', 'japanese-jlpt-keigo-workplace-tutor'],
      },
      {
        query: 'ke hoach tra no snowball vay mua nha',
        expectedIds: ['personal-debt-snowball-avalanche-plan', 'home-buying-mortgage-readiness-audit'],
      },
      {
        query: 'len thuc don com nha meal prep va sua thoi quen kho ngu mat ngu',
        expectedIds: ['vietnamese-balanced-meal-prep-week', 'sleep-hygiene-circadian-reset-plan'],
      },
    ];

    for (const tc of cases) {
      const result = matchNaturalLanguageIntent(tc.query, SEED_PROMPTS);
      expect(result.matches.length).toBeGreaterThan(0);
      expect(
        result.matches.some((m) => tc.expectedIds.includes(m.prompt.id)),
        `Query "${tc.query}" did not surface any of [${tc.expectedIds.join(', ')}]; got [${result.matches.map((m) => m.prompt.id).join(', ')}]`
      ).toBe(true);
    }
  });

  it('routes v3.2 messy queries for Game Dev, Unity/UE5/Godot, Blender, Assets, Concept Art & Graphic Design across 600 prompts', () => {
    const cases: Array<{ query: string; expectedIds: string[] }> = [
      {
        query: 'thiet ke gdd core loop game va can bang kinh te faucet sink',
        expectedIds: [
          'game-gdd-onepager-pillar-spec',
          'game-core-loop-meta-retention-architect',
          'game-economy-faucet-sink-balancer',
        ],
      },
      {
        query: 'code unity urp profiler ue5 gas gameplay ability godot fsm netcode rollback',
        expectedIds: [
          'unity-csharp-scriptableobject-event-arch',
          'unity-urp-mobile-drawcall-profiler-audit',
          'ue5-gameplay-ability-system-gas-architect',
          'godot4-gdscript-fsm-signal-architecture',
          'game-netcode-client-prediction-rollback',
        ],
      },
      {
        query: 'blender retopo luoi quad uv unwrap udim baking normal va python bpy',
        expectedIds: [
          'blender-retopology-game-ready-quad-flow',
          'blender-uv-unwrap-texel-density-udim',
          'blender-high-to-low-bake-normal-ao-cage',
          'blender-python-bpy-batch-asset-exporter',
        ],
      },
      {
        query: 'lam game asset modular trim sheet substance painter pixel art sprite sheet',
        expectedIds: [
          'asset-modular-kitbash-trim-sheet-atlas',
          'asset-substance-painter-smart-material',
          'asset-pixel-art-sprite-sheet-animation',
          'asset-hero-prop-lod-collision-spec',
        ],
      },
      {
        query: 'thiet ke logo grid bo nhan dien brand identity wordmark in an cmyk va art bible',
        expectedIds: [
          'graphic-logo-grid-optical-balance-system',
          'graphic-brand-identity-guidelines-book',
          'graphic-vietnamese-wordmark-custom-lettering',
          'graphic-print-prepress-cmyk-foil-spec',
          'art-game-art-bible-style-guide-master',
        ],
      },
    ];

    for (const tc of cases) {
      const result = matchNaturalLanguageIntent(tc.query, SEED_PROMPTS);
      expect(result.matches.length).toBeGreaterThan(0);
      expect(
        result.matches.some((m) => tc.expectedIds.includes(m.prompt.id)),
        `Query "${tc.query}" did not surface any of [${tc.expectedIds.join(', ')}]; got [${result.matches.map((m) => m.prompt.id).join(', ')}]`
      ).toBe(true);
    }
  });

  it('routes v3.3 messy queries for Diablo IV/PoE2, DST 2.5D, Skill VFX, Combat Animation & AI Free Tools across 680 prompts', () => {
    const cases: Array<{ query: string; expectedIds: string[] }> = [
      {
        query: 'lam boss va skill lua giong diablo 4 poe2 cot sang loot beam arpg',
        expectedIds: [
          'vibe-diablo4-poe2-dark-arpg-art-bible-prompt',
          'vibe-diablo4-poe2-grotesque-boss-monster-design',
          'vfx-arpg-fire-meteor-nova-diablo-poe2',
          'vfx-loot-drop-beam-rarity-pillar-shader',
        ],
      },
      {
        query: 've nhan vat 2.5d billboard line boil giong dont starve together krita',
        expectedIds: [
          'vibe-dst-dont-starve-art-style-lock-bible',
          'vibe-dst-character-puppet-parts-swap-sheet',
          'vibe-dst-25d-billboard-world-blender-godot-unity',
          'vibe-dst-sketchy-line-boil-animation-workflow',
        ],
      },
      {
        query: 'dung asset 3d hunyuan3d trellis comfyui material maker blender free tools',
        expectedIds: [
          'free-ai-3d-concept-to-hunyuan-trellis-blender',
          'free-blender-cleanup-ai-generated-mesh',
          'free-comfyui-ipadapter-game-art-style-lock',
          'free-material-maker-procedural-pbr-textures',
        ],
      },
      {
        query: 'hieu ung skill chem kiem slash trail combo 3 nhat mixamo cascadeur animation',
        expectedIds: [
          'vfx-melee-sword-slash-ribbon-smear-trails',
          'anim-blender-combat-combo-3hit-anticipation',
          'anim-mixamo-to-blender-rigify-retarget-clean',
          'anim-cascadeur-free-physics-combat-motion',
        ],
      },
    ];

    for (const tc of cases) {
      const result = matchNaturalLanguageIntent(tc.query, SEED_PROMPTS);
      expect(result.matches.length).toBeGreaterThan(0);
      expect(
        result.matches.some((m) => tc.expectedIds.includes(m.prompt.id)),
        `Query "${tc.query}" did not surface any of [${tc.expectedIds.join(', ')}]; got [${result.matches.map((m) => m.prompt.id).join(', ')}]`
      ).toBe(true);
    }
  });
});
