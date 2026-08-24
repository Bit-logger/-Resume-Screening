import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function RadarChart({ matchedSkills, missingSkills }) {
  // Create data for the radar chart
  // We'll give a score of 100 to matched skills, and 20 to missing skills just for visualization
  const data = [
    ...matchedSkills.map(s => ({ subject: s, A: 100, fullMark: 100 })),
    ...missingSkills.slice(0, 8 - matchedSkills.length).map(s => ({ subject: s, A: 20, fullMark: 100 }))
  ];

  if (data.length === 0) return null;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#1E293B" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <Radar name="Skill Match" dataKey="A" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.5} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#131B2C', borderColor: '#1E293B', color: '#fff', borderRadius: '0.5rem' }}
            itemStyle={{ color: '#38BDF8' }}
            formatter={(value, name, props) => {
              return [value === 100 ? 'Matched' : 'Missing', 'Status'];
            }}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
