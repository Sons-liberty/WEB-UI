import Link from 'next/link';
import { EDUCATION_SKILLS } from '@/lib/educationSkills';

export default function EducationSkillsModule() {
  return (
    <section className="py-20 px-4 bg-base-100" id="education-skills">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 relative inline-block left-1/2 -translate-x-1/2">
          教育场景 Skills 试用模块
          <span className="absolute -bottom-4 left-0 w-full h-1 bg-info rounded-full"></span>
        </h2>
        <p className="text-center text-base-content/70 mb-12 max-w-3xl mx-auto">
          基于现有 AI 图像处理能力，整理了 3 个可直接落地到教学和校园运营流程中的技能场景，点击即可跳转试用。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_SKILLS.map((skill) => (
            <div key={skill.id} className="card bg-base-200 shadow-xl border border-base-300">
              <div className="card-body">
                <h3 className="card-title text-lg text-info">{skill.title}</h3>
                <p className="text-sm text-base-content/80">{skill.scenario}</p>
                <div className="divider my-1"></div>
                <p className="text-sm">
                  <span className="font-semibold">试用目标：</span>
                  {skill.trialGoal}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">业务价值：</span>
                  {skill.value}
                </p>
                <div className="card-actions justify-end mt-3">
                  <Link href={`/processing?skill=${skill.id}`} className="btn btn-info btn-sm">
                    去试用
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
