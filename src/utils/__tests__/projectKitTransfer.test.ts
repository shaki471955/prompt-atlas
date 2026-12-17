import { describe, expect, it } from 'vitest';
import { buildDefaultGameProjectsWorkspace } from '../../data/assetBibleTemplates';
import type { PipelinePersistedState, PromptItem } from '../../types/prompt';
import {
  buildProjectKitFilename,
  parseAndValidateProjectKitText,
  serializeProjectKitToJson,
} from '../projectKitTransfer';

const SAMPLE_CUSTOM_PROMPT: PromptItem = {
  id: 'custom-v43-test-prompt',
  title: 'Custom Vaal Boss Shader Prompt',
  summary: 'Prompt custom cho boss shader Vaal.',
  category: 'Game & 3D Art',
  model: 'Claude',
  difficulty: 'Pro',
  author: 'Operator',
  authorRole: 'Tech Artist',
  tags: ['poe2', 'shader'],
  content: 'Thiết kế shader cho {{boss_name}}.',
  variables: [
    {
      key: 'boss_name',
      label: 'Tên Boss',
      placeholder: 'Nhập tên boss',
      defaultValue: 'Vaal Warden',
    },
  ],
  votes: 1,
  copies: 0,
  createdAt: '2026-12-17',
};

describe('Project Kit Transfer (v4.3)', () => {
  it('round-trips workspace, pipeline state, and custom prompts cleanly', () => {
    const workspace = buildDefaultGameProjectsWorkspace();
    const pipelineState: PipelinePersistedState = {
      activePipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      completedByPipeline: {
        'pipeline-diablo4-school1-cloud-bpy-crypt-hud': [1, 2],
      },
      valuesByPipeline: {
        'pipeline-diablo4-school1-cloud-bpy-crypt-hud': {
          crypt_region: 'Hầm Mộ Bazan',
        },
      },
      handoffNotesByPipeline: {},
      trackFilter: 'free-cloud-code',
      vibeFilter: 'Diablo IV',
    };

    const json = serializeProjectKitToJson({
      workspace,
      pipelineState,
      customPrompts: [SAMPLE_CUSTOM_PROMPT],
    });

    const filename = buildProjectKitFilename('Diablo IV Act 1');
    expect(filename).toMatch(/^promptatlas-kit-diablo-iv-act-1-\d{4}-\d{2}-\d{2}\.json$/);

    const parsed = parseAndValidateProjectKitText(
      json,
      new Set(['existing-seed-id'])
    );
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.projects).toHaveLength(3);
      expect(parsed.activeProjectId).toBe(workspace.activeProjectId);
      expect(parsed.totalAssetsCount).toBe(58);
      expect(parsed.pipelineState?.completedByPipeline['pipeline-diablo4-school1-cloud-bpy-crypt-hud']).toEqual([1, 2]);
      expect(parsed.promptImport.addedCount).toBe(1);
      expect(parsed.promptImport.validPrompts[0].id).toBe(
        SAMPLE_CUSTOM_PROMPT.id
      );
    }

    // Deduplicate when custom prompt already exists
    const deduped = parseAndValidateProjectKitText(
      json,
      new Set([SAMPLE_CUSTOM_PROMPT.id])
    );
    expect(deduped.ok).toBe(true);
    if (deduped.ok) {
      expect(deduped.promptImport.addedCount).toBe(0);
      expect(deduped.promptImport.skippedDuplicateCount).toBe(1);
    }
  });

  it('rejects malformed payloads, wrong schema versions, and prototype pollution keys', () => {
    expect(
      parseAndValidateProjectKitText('{not-json', new Set()).ok
    ).toBe(false);

    expect(
      parseAndValidateProjectKitText(
        JSON.stringify({ kind: 'wrong-kind', schemaVersion: 1, projects: [] }),
        new Set()
      ).ok
    ).toBe(false);

    const rawWithProto =
      '{"schemaVersion":2,"kind":"promptatlas-project-kit","activeProjectId":"p1","projects":[{"id":"p1","name":"Bad","__proto__":{"polluted":true},"styleDna":{"enabled":true},"assets":[]}],"customPrompts":[]}';
    const protoResult = parseAndValidateProjectKitText(rawWithProto, new Set());
    expect(protoResult.ok).toBe(false);
    if (!protoResult.ok) {
      expect(protoResult.fatalError).toContain('nguy hiểm');
    }
  });
});
