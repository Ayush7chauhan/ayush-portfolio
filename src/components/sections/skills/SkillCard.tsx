import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../../../types/skill';

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-card rounded-xl p-5 shadow-sm border border-border-subtle hover:shadow-md transition-all flex flex-col items-center justify-center gap-3 group"
    >
      <div className="w-12 h-12 bg-surface text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="font-bold text-lg">{skill.name.charAt(0)}</span>
      </div>
      <h4 className="font-medium text-text-main text-center">{skill.name}</h4>
      <div className="w-full bg-surface rounded-full h-1.5 overflow-hidden">
        <motion.div 
          className="bg-primary h-1.5 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
        ></motion.div>
      </div>
    </motion.div>
  );
};
