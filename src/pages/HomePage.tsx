import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchForm, { SearchFilters } from '../components/SearchForm';
import ExpertCard from '../components/ExpertCard';
import { mockExperts, Expert } from '../data/mockExperts';

const HomePage = () => {
  const [experts, setExperts] = useState<Expert[]>(mockExperts);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = (filters: SearchFilters) => {
    setSearchPerformed(true);
    
    let filtered = [...mockExperts];

    if (filters.nom) {
      filtered = filtered.filter(expert =>
        expert.nom.toLowerCase().includes(filters.nom.toLowerCase())
      );
    }

    if (filters.prenom) {
      filtered = filtered.filter(expert =>
        expert.prenom.toLowerCase().includes(filters.prenom.toLowerCase())
      );
    }

    if (filters.nationalite) {
      filtered = filtered.filter(expert =>
        expert.nationalite === filters.nationalite
      );
    }

    if (filters.langues.length > 0) {
      filtered = filtered.filter(expert =>
        filters.langues.some(langue => expert.langues.includes(langue))
      );
    }

    if (filters.motCle) {
      const motCleLower = filters.motCle.toLowerCase();
      filtered = filtered.filter(expert =>
        expert.documents.some(doc => doc.toLowerCase().includes(motCleLower)) ||
        expert.description.toLowerCase().includes(motCleLower) ||
        expert.specialite.toLowerCase().includes(motCleLower)
      );
    }

    setExperts(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <section id="accueil" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#002D62] to-[#00AEEF] opacity-90"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.2
        }}></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Trouvez l'expert qu'il vous faut
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl mb-8 text-gray-100"
            >
              Recherchez parmi des milliers d'experts qualifiés dans tous les domaines
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-3xl font-bold">{mockExperts.length}+</div>
                <div className="text-sm">Experts disponibles</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm">Domaines d'expertise</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-sm">Vérifiés</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="recherche" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 -mt-10 md:-mt-20 relative z-10">
        <SearchForm onSearch={handleSearch} />
      </section>

      <section id="experts" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">
            {searchPerformed ? `Résultats de recherche (${experts.length})` : 'Nos experts'}
          </h2>
          <p className="text-gray-600 text-lg">
            {searchPerformed
              ? experts.length > 0
                ? 'Experts correspondant à vos critères'
                : 'Aucun expert ne correspond à vos critères'
              : 'Découvrez notre sélection d\'experts de renom'}
          </p>
        </motion.div>

        {experts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {experts.map((expert, index) => (
              <ExpertCard key={expert.id} expert={expert} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-600">Aucun résultat trouvé</p>
            <p className="text-gray-500 mt-2">Essayez de modifier vos critères de recherche</p>
          </motion.div>
        )}
      </section>

      <section id="contact" className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-white max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Besoin d'aide ?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Notre équipe est là pour vous accompagner dans votre recherche d'experts
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#002D62] px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Nous contacter
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
