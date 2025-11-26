import { motion } from 'framer-motion';
import { Expert } from '../data/mockExperts';

interface ExpertCardProps {
  expert: Expert;
  index: number;
}

const ExpertCard = ({ expert, index }: ExpertCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={expert.photo}
          alt={`${expert.prenom} ${expert.nom}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] to-transparent opacity-60"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white text-xl font-bold">
            {expert.prenom} {expert.nom}
          </h3>
          <p className="text-[#00AEEF] text-sm font-medium">{expert.specialite}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            {expert.nationalite}
          </span>
          <span className="text-sm text-gray-600">
            {expert.experience} ans d'expérience
          </span>
        </div>

        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {expert.description}
        </p>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 mb-2">Langues :</p>
          <div className="flex flex-wrap gap-2">
            {expert.langues.map(langue => (
              <span
                key={langue}
                className="text-xs bg-[#00AEEF] bg-opacity-10 text-[#002D62] px-2 py-1 rounded"
              >
                {langue}
              </span>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-[#002D62] text-white py-2 rounded-lg font-medium hover:bg-[#00AEEF] transition-colors"
        >
          Voir le profil
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ExpertCard;
