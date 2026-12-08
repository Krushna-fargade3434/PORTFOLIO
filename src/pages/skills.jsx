import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: '💬',
    items: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    icon: '🖼️',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'EJS'],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Java Web'],
  },
  {
    title: 'Databases & Platforms',
    icon: '🗄️',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Supabase'],
  },
  {
    title: 'Development Tools',
    icon: '🧰',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'MongoDB Atlas', 'Vercel'],
  },
  {
    title: 'Additional Technologies',
    icon: '🔌',
    items: ['Maven', 'Vite', 'Netlify', 'OpenAI API'],
  },
];

function Skills() {
  return (
    <AnimatedSection className="py-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technical Skills"
          description="A practical toolkit built through coursework, personal projects, and professional experience."
          align="center"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="card p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">{group.icon}</span>
                <h3 className="text-card-heading" style={{ color: 'var(--text-primary)' }}>
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="badge">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default Skills;
