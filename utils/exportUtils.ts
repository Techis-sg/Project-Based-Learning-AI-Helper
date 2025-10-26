
import type { Project } from '../types';

const downloadFile = (filename: string, content: string, mimeType: string) => {
  const element = document.createElement('a');
  const file = new Blob([content], { type: mimeType });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element); // Required for this to work in FireFox
  element.click();
  document.body.removeChild(element);
};

export const exportAsJson = (project: Project) => {
  const filename = `${project.projectName.replace(/\s+/g, '_')}.json`;
  const content = JSON.stringify(project, null, 2);
  downloadFile(filename, content, 'application/json');
};

export const exportAsMarkdown = (project: Project) => {
  const filename = `${project.projectName.replace(/\s+/g, '_')}.md`;
  let content = `# ${project.projectName}\n\n`;
  content += `> ${project.tagline}\n\n`;
  content += `## Overview\n\n${project.overview}\n\n`;

  content += `## 📝 Product Requirements Document (PRD)\n\n`;
  content += `### Introduction\n\n${project.prd.introduction}\n\n`;
  content += `### User Personas\n\n${project.prd.userPersonas.map(p => `- ${p}`).join('\n')}\n\n`;
  content += `### Features\n\n${project.prd.features.map(f => `- **${f.feature}:** ${f.description}`).join('\n')}\n\n`;
  content += `### Technical Requirements\n\n${project.prd.technicalRequirements}\n\n`;

  content += `## 🗺️ Project Plan (MCP)\n\n`;
  content += `### Mission\n\n${project.projectPlan.mission}\n\n`;
  content += `### Context\n\n${project.projectPlan.context}\n\n`;
  content += `### Plan\n\n${project.projectPlan.plan.map(p => `#### ${p.phase}\n\n${p.tasks.map(t => `- [ ] ${t}`).join('\n')}`).join('\n\n')}\n\n`;

  content += `## 🎨 Design Guide\n\n`;
  content += `### Color Palette\n\n${project.designGuide.colorPalette.map(c => `- **${c.name}:** \`${c.hex}\``).join('\n')}\n\n`;
  content += `### Typography\n\n- **Header:** ${project.designGuide.typography.headerFont}\n- **Body:** ${project.designGuide.typography.bodyFont}\n\n`;
  content += `### UI/UX Principles\n\n${project.designGuide.uiUxPrinciples.map(p => `- ${p}`).join('\n')}\n\n`;
  content += `### Copywriting Tone\n\n${project.designGuide.copywritingTone}\n\n`;

  content += `## 💻 Implementation Details\n\n`;
  content += `### Features to Build\n\n${project.implementationDetails.featuresToBuild.map(f => `#### ${f.feature}\n\n${f.details}`).join('\n\n')}\n\n`;
  content += `### Suggested Libraries\n\n${project.implementationDetails.suggestedLibraries.map(l => `- **${l.name}:** ${l.reason}`).join('\n')}\n\n`;

  content += `## 🎓 Learning Outcomes\n\n`;
  content += `### Technical Skills Gained\n\n${project.learningOutcomes.technicalSkills.map(s => `- ${s}`).join('\n')}\n\n`;
  content += `### Soft Skills Gained\n\n${project.learningOutcomes.softSkills.map(s => `- ${s}`).join('\n')}\n\n`;

  downloadFile(filename, content, 'text/markdown');
};
