#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import prompts from 'prompts';
import degit from 'degit';
import { blue, green, cyan, red } from 'kolorist';

async function init() {
  console.log(cyan('\n🚀 Ласкаво просимо до Website-Template\n'));

  const response = await prompts([
    {
      type: 'text',
      name: 'projectName',
      message: 'Назва вашого проекту:',
      initial: 's3d-site-project'
    }
  ]);

  const { projectName } = response;
  if (!projectName) return;

  const targetDir = path.join(process.cwd(), projectName);

  const emitter = degit('VitaliiParkhomchuk/website-template', {
    cache: false,
    force: true,
  });

  console.log(blue(`\n⏳ Копіювання шаблону в ${targetDir}...`));

  try {
    await emitter.clone(targetDir);

    const pkgPath = path.join(targetDir, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
      pkg.name = projectName;
      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    }

    console.log(green('\n✅ Успішно! Проект створено.'));
    console.log(`\nВиконайте команди:`);
    console.log(cyan(`  cd ${projectName}`));
    console.log(cyan(`  npm install`));
    console.log(cyan(`  npm run dev\n`));

  } catch (err) {
    console.error(red('\n❌ Помилка завантаження шаблону:'), err.message);
  }
}

init();