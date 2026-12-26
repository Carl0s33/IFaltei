const { withAppBuildGradle } = require('expo/config-plugins');

// O Ninja do SDK Android no Windows limita os caminhos dos objetos C++ a 260 caracteres.
const ajuste = `    if (System.getProperty("os.name").startsWith("Windows")) {
        externalNativeBuild {
            cmake {
                buildStagingDirectory new File(System.getProperty("user.home"), ".cxx/ifaltei")
            }
        }
    }`;

module.exports = function withAndroidCmake(config) {
  return withAppBuildGradle(config, (config) => {
    const gradle = config.modResults;
    if (gradle.language !== 'groovy' || !/defaultConfig\s*\{/.test(gradle.contents)) {
      throw new Error('Não foi possível localizar o defaultConfig no build.gradle do app.');
    }

    if (!gradle.contents.includes('.cxx/ifaltei')) {
      gradle.contents = gradle.contents.replace(/android\s*\{/, (inicio) => inicio + '\n' + ajuste);
    }

    const limite = '-DCMAKE_OBJECT_PATH_MAX=250';
    if (gradle.contents.includes('-DCMAKE_OBJECT_PATH_MAX=')) {
      gradle.contents = gradle.contents.replace(/-DCMAKE_OBJECT_PATH_MAX=\d+/g, limite);
    } else {
      gradle.contents = gradle.contents.replace(
        /defaultConfig\s*\{/,
        (inicio) => `${inicio}
        externalNativeBuild {
            cmake {
                arguments "${limite}"
            }
        }`,
      );
    }
    return config;
  });
};
