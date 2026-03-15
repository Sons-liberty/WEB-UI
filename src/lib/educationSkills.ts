export interface EducationSkill {
  id: string;
  title: string;
  scenario: string;
  value: string;
  trialGoal: string;
  recommendedKeywords: string[];
}

export const EDUCATION_SKILLS: EducationSkill[] = [
  {
    id: 'courseware-cleanup',
    title: '课件文档净化',
    scenario: '教师拍照上传板书/讲义后，自动去阴影并增强可读性',
    value: '快速沉淀高质量课件素材，便于二次编辑和共享',
    trialGoal: '上传拍照文档，验证去阴影和文字清晰度提升效果',
    recommendedKeywords: ['document', 'shadow', 'scan', 'enhance', '文档', '阴影'],
  },
  {
    id: 'profile-avatar-matting',
    title: '校园头像抠图',
    scenario: '学生证件照、社团宣传照一键抠图生成透明背景素材',
    value: '降低设计门槛，快速生成统一视觉素材',
    trialGoal: '上传人像照片，验证发丝边缘和背景分离质量',
    recommendedKeywords: ['matting', 'portrait', 'human', '抠图', '人像'],
  },
  {
    id: 'teaching-material-watermark',
    title: '教学资料去水印',
    scenario: '历史教学图片素材修复，去除干扰性水印后用于课堂讲解',
    value: '提升教学演示的视觉清晰度和专注度',
    trialGoal: '上传含明显水印图片，验证主体内容保留效果',
    recommendedKeywords: ['watermark', 'remove', '去水印'],
  },
];

export function getEducationSkillById(skillId: string | null): EducationSkill | undefined {
  if (!skillId) return undefined;
  return EDUCATION_SKILLS.find((skill) => skill.id === skillId);
}
