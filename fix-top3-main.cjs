const fs = require('fs');
let code = fs.readFileSync('src/components/Top3Designers.tsx', 'utf-8');

code = code.replace(
  '<div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">',
  '<div className="flex flex-col gap-6 max-w-3xl mx-auto">'
);

// We need to change the designer card layout to look good horizontally if it's a vertical list.
// Or just let it be a wide card.
// "و خليهوم في الرئيسي يبق مفيش زياره القناه يبق ال3 فوق بعضيهوم"
const oldCard = `            <motion.div
              key={designer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4">
                <span className={\`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white shadow-lg \${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-neutral-400' : 'bg-amber-700'}\`}>
                  {i + 1}
                </span>
              </div>
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-neutral-800 group-hover:border-amber-500 transition-colors">
                <img src={designer.imageUrl || \`https://api.dicebear.com/7.x/initials/svg?seed=\${designer.name}&backgroundColor=059669,0d9488\`} alt={designer.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-center text-white mb-2">{designer.name}</h3>
              {designer.description && (
                <p className="text-sm text-neutral-400 text-center mb-6 line-clamp-2">{designer.description}</p>
              )}
              {designer.channelUrl && (
                <a href={designer.channelUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-amber-500/10 text-amber-500 font-medium hover:bg-amber-500/20 transition-colors">
                  <ExternalLink size={16} />
                  زيارة القناة
                </a>
              )}
            </motion.div>`;

const newCard = `            <motion.div
              key={designer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/50 transition-colors flex items-center gap-6"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-neutral-800 group-hover:border-amber-500 transition-colors">
                  <img src={designer.imageUrl || \`https://api.dicebear.com/7.x/initials/svg?seed=\${designer.name}&backgroundColor=059669,0d9488\`} alt={designer.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <span className={\`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white shadow-lg border-2 border-neutral-950 \${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-neutral-400' : 'bg-amber-700'}\`}>
                    {i + 1}
                  </span>
                </div>
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-2xl font-bold text-white mb-2">{designer.name}</h3>
                {designer.description && (
                  <p className="text-neutral-400">{designer.description}</p>
                )}
              </div>
            </motion.div>`;

code = code.replace(oldCard, newCard);

fs.writeFileSync('src/components/Top3Designers.tsx', code);
