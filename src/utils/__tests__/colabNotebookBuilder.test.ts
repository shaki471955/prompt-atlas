import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { createProjectProfileFromPreset } from '../../data/assetBibleTemplates';
import { PROJECT_STYLE_DNA_PRESETS } from '../projectStyleDna';
import { adaptPromptForAiTool } from '../aiToolAdapter';
import {
  buildBatchAssetBibleColabNotebook,
  buildColabNotebookFilename,
  buildSingleAssetColabNotebook,
  serializeColabNotebook,
} from '../colabNotebookBuilder';

describe('Google Colab .ipynb Builder (v4.3)', () => {
  it('generates a valid nbformat 4.5 single-asset Colab notebook with %%writefile cells and QA turntable', () => {
    const prompt =
      SEED_PROMPTS.find(
        (p) => p.id === 'cloud-bpy-poe2-baroque-altar-pillar-generator'
      ) ?? SEED_PROMPTS[0];

    const dna = PROJECT_STYLE_DNA_PRESETS['poe2-vaal-baroque'];
    const values = Object.fromEntries(
      prompt.variables.map((v) => [v.key, v.defaultValue || 'Vaal Altar'])
    );
    const adapted = adaptPromptForAiTool(
      prompt,
      values,
      'blender-cloud-bpy',
      '1:1',
      dna
    );
    expect(adapted.blenderScript).toBeTruthy();

    const doc = buildSingleAssetColabNotebook({
      prompt,
      values,
      aspectRatio: '1:1',
      styleDna: dna,
      blenderScript: adapted.blenderScript!,
    });

    expect(doc.nbformat).toBe(4);
    expect(doc.nbformat_minor).toBe(5);
    expect(doc.cells).toHaveLength(5);

    const jsonText = serializeColabNotebook(doc);
    const reparsed = JSON.parse(jsonText) as typeof doc;
    expect(reparsed.cells[0].cell_type).toBe('markdown');
    expect(reparsed.cells[1].source.join('')).toContain('4.2.3');
    expect(reparsed.cells[2].source.join('')).toContain('%%writefile /content/generate_');
    expect(reparsed.cells[2].source.join('')).toContain('bpy.ops.export_scene.gltf');
    expect(reparsed.cells[3].source.join('')).toContain('%%writefile /content/run_qa_turntable.py');
    const qaScript = reparsed.cells[3].source.join('');
    expect(qaScript).toContain('bpy.context.scene.render.engine = "CYCLES"');
    expect(qaScript).toContain('bpy.context.scene.cycles.device = "CPU"');
    expect(qaScript).not.toContain('BLENDER_EEVEE_NEXT');
    expect(qaScript).not.toContain('direction =');
    expect(reparsed.cells[4].source.join('')).toContain('turntable_qa.png');
    expect(reparsed.cells[4].source.join('')).toContain('qa_report.json');
    expect(reparsed.cells[4].source.join('')).toContain('google.colab');

    expect(buildColabNotebookFilename('Test Asset #1')).toBe(
      'test_asset_1_colab_blender42.ipynb'
    );
  });

  it('builds a valid batch Colab notebook embedding manifest.json and batch_qa_report.csv', () => {
    const project = createProjectProfileFromPreset('diablo4-grimdark', 'Sanctuary Act 1');
    const doc = buildBatchAssetBibleColabNotebook(project);

    expect(doc.cells).toHaveLength(5);
    const jsonText = serializeColabNotebook(doc);
    const reparsed = JSON.parse(jsonText);
    const manifestCell = reparsed.cells[2].source.join('');
    const scriptCell = reparsed.cells[3].source.join('');
    const runnerCell = reparsed.cells[4].source.join('');

    expect(manifestCell).toContain('%%writefile /content/manifest.json');
    expect(manifestCell).toContain('ENV_Crypt_Floor_Wall_4m');
    expect(scriptCell).toContain('batch_qa_report.csv');
    expect(runnerCell).toContain('_asset_pack.zip');
  });
});
