import { motion } from 'framer-motion';
import { useState } from 'react';
import { languesDisponibles, nationalitesDisponibles } from '../data/mockExperts';

interface SearchFormProps {
  onSearch: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  nom: string;
  prenom: string;
  langues: string[];
  nationalite: string;
  motCle: string;
}

const SearchForm = ({ onSearch }: SearchFormProps) => {
  const [filters, setFilters] = useState<SearchFilters>({
    nom: '',
    prenom: '',
    langues: [],
    nationalite: '',
    motCle: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const toggleLangue = (langue: string) => {
    setFilters(prev => ({
      ...prev,
      langues: prev.langues.includes(langue)
        ? prev.langues.filter(l => l !== langue)
        : [...prev.langues, langue]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-[#002D62] mb-6">
        Recherche d'experts
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom
            </label>
            <input
              type="text"
              value={filters.nom}
              onChange={(e) => setFilters({ ...filters, nom: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent transition-all"
              placeholder="Entrez un nom"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prénom
            </label>
            <input
              type="text"
              value={filters.prenom}
              onChange={(e) => setFilters({ ...filters, prenom: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent transition-all"
              placeholder="Entrez un prénom"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mots-clés dans les documents
          </label>
          <input
            type="text"
            value={filters.motCle}
            onChange={(e) => setFilters({ ...filters, motCle: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent transition-all"
            placeholder="Rechercher dans le contenu des documents"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nationalité
          </label>
          <select
            value={filters.nationalite}
            onChange={(e) => setFilters({ ...filters, nationalite: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent transition-all"
          >
            <option value="">Toutes les nationalités</option>
            {nationalitesDisponibles.map(nat => (
              <option key={nat} value={nat}>{nat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Langues parlées
          </label>
          <div className="flex flex-wrap gap-2">
            {languesDisponibles.map(langue => (
              <motion.button
                key={langue}
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleLangue(langue)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filters.langues.includes(langue)
                    ? 'bg-[#00AEEF] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {langue}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Rechercher
        </motion.button>
      </form>
    </motion.div>
  );
};

export default SearchForm;
