import { LucideIcon, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCardProps {
    label: string;
    value: string | number;
    isEncrypted?: boolean;
    subValue?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, isEncrypted, subValue }) => {
    return (
        <div className="card flex flex-col justify-between h-full bg-[#F4F4F4]/50 border-gray-100">
            <div>
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{label}</span>
                    {isEncrypted && <Lock size={12} className="text-[#FFD208]" />}
                </div>
                <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
                    {value}
                </div>
            </div>
            {subValue && (
                <div className="mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    {subValue}
                </div>
            )}
        </div>
    );
};

export default StatCard;
