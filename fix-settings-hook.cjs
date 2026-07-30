const fs = require('fs');
let code = fs.readFileSync('src/hooks/useSettings.ts', 'utf-8');

code = code.replace(
  '  kickLiveCategory?: string;\n}',
  '  kickLiveCategory?: string;\n  visionRpLogo?: string;\n  visionRpDiscord?: string;\n  visionRpFeatures?: string;\n}'
);

fs.writeFileSync('src/hooks/useSettings.ts', code);
