import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function Home() {
  return (
    <div className="pb-8">
      {/* Hero Section with Dynamic Image */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F4B41A]/30 to-[#FFF8E7]" />
        <img
          src="https://images.unsplash.com/photo-1641135309825-4d703d0225a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Community collaboration"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-4" style={{ color: '#5C3D2E' }}>
              Community Data Analysis & Decision Support System
            </h1>
            <p className="mb-6 text-lg opacity-90" style={{ color: '#5C3D2E' }}>
              Arbourthorne, Sheffield
            </p>
            <Link to="/survey">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full text-white font-semibold shadow-lg flex items-center gap-2 mx-auto"
                style={{ backgroundColor: '#F4B41A' }}
              >
                Take the Survey <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Project Introduction */}
      <section className="px-6 py-8" style={{ backgroundColor: '#FFF8E7' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="inline-block px-4 py-2 rounded-full mb-4 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
            <h2 style={{ color: 'white' }}>About the Project</h2>
          </div>
          <p className="leading-relaxed mb-4" style={{ color: '#5C3D2E' }}>
            Commissioned by Sheffield community organizations, this project builds a community data analysis and decision support system focusing on housing, safety, financial inclusion, and other livelihood issues.
          </p>
          <p className="leading-relaxed" style={{ color: '#5C3D2E' }}>
            The project introduces fundamental data processing and automated analysis methods, combining resident qualitative feedback with geospatial data to create visualized decision-making evidence for municipal departments, supporting precise identification of community issues and policy intervention.
          </p>
        </motion.div>
      </section>

      {/* Methodology */}
      <section className="px-6 py-8" style={{ backgroundColor: '#FFFBF0' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
            <h2 style={{ color: 'white' }}>Methodology</h2>
          </div>
        </motion.div>

        <div className="mb-8">
          <div className="flex items-start mb-3">
            <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#F4B41A' }}></div>
            <h3 style={{ color: '#5C3D2E' }}>Data Modeling & Processing</h3>
          </div>
          <p className="ml-5 leading-relaxed opacity-80">
            Using Python to clean and structure resident feedback text data, building a basic classification and tagging system to transform unstructured qualitative data into analyzable datasets, combined with GIS spatial data for multi-source data fusion analysis.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-start mb-3">
            <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#F4B41A' }}></div>
            <h3 style={{ color: '#5C3D2E' }}>Automated Analysis & Insight Extraction</h3>
          </div>
          <p className="ml-5 leading-relaxed opacity-80">
            Based on text analysis methods (such as keyword extraction and simple clustering logic), categorizing community feedback by theme and identifying hotspots, assisting in identifying spatial distribution characteristics of core issues like housing and safety.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-start mb-3">
            <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#F4B41A' }}></div>
            <h3 style={{ color: '#5C3D2E' }}>Data Visualization & Productization</h3>
          </div>
          <p className="ml-5 leading-relaxed opacity-80">
            Transforming analysis results into interactive digital maps and visualization reports, improving the readability of complex data so that municipal personnel without technical backgrounds can quickly understand problem structures.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-start mb-3">
            <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: '#F4B41A' }}></div>
            <h3 style={{ color: '#5C3D2E' }}>Cross-stakeholder Collaboration</h3>
          </div>
          <p className="ml-5 leading-relaxed opacity-80">
            Collaborating with community residents and organizations to collect frontline needs and transform them into data analysis problems; reporting analysis results to municipal liaison personnel, explaining the connection between model results and actual community issues.
          </p>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="px-6 py-8" style={{ backgroundColor: '#FFF8E7' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
            <h2 style={{ color: 'white' }}>Focus Areas</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🏠", title: "Housing" },
              { icon: "🛡️", title: "Safety" },
              { icon: "💰", title: "Financial Inclusion" },
              { icon: "📊", title: "Data Analysis" },
            ].map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-lg shadow-sm"
                style={{ backgroundColor: 'white', border: '2px solid #F4B41A' }}
              >
                <div className="mb-3 text-4xl">{area.icon}</div>
                <h3 style={{ color: '#5C3D2E' }}>{area.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Project Outcomes */}
      <section className="px-6 py-8" style={{ backgroundColor: '#FFFBF0' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
            <h2 style={{ color: 'white' }}>Project Outcomes</h2>
          </div>

          <div className="space-y-4">
            {[
              "Built community multi-source data fusion analysis process, achieving structured and systematic analysis of qualitative feedback data",
              "Identified core issues in housing, safety, and other areas with their spatial distribution characteristics, forming actionable priority recommendations",
              "Delivered interactive data maps and analysis reports for municipal departments, significantly improving data usability in public decision-making",
              "Project outcomes adopted by community organizations and submitted to municipal departments, providing data support for precise community governance and policy-making",
            ].map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-lg shadow-sm"
                style={{ backgroundColor: 'white', borderLeft: '4px solid #F4B41A' }}
              >
                <p className="leading-relaxed" style={{ color: '#5C3D2E' }}>
                  {outcome}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
