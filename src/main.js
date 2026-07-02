function getInitialSceneFromQuery() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('level') === '1') return 'Level1Scene';
  if (params.get('level') === '2') return 'Level2Scene';
  if (params.get('level') === '3') return 'Level3Scene';
  const KNOWN = ['TitleScene', 'TutorialScene', 'Level1Scene', 'Level2Scene', 'Level3Scene'];
  if (KNOWN.includes(params.get('scene'))) return params.get('scene');
  return 'TitleScene';
}

function getSceneOrder() {
  const sceneClasses = {
    TitleScene,
    TutorialScene,
    Level1Scene,
    Level2Scene,
    Level3Scene,
  };
  const sceneKeys = Object.keys(sceneClasses);
  const initialScene = getInitialSceneFromQuery();
  const orderedKeys = [
    initialScene,
    ...sceneKeys.filter((key) => key !== initialScene),
  ];
  return orderedKeys.map((key) => sceneClasses[key]);
}

const config = {
  type: Phaser.AUTO,
  width: 960,
  height: 540,
  backgroundColor: '#1a1a2e',
  physics: {
    default: 'matter',
    matter: { gravity: { y: 1.5 }, debug: false }
  },
  scene: getSceneOrder(),
};

window._game = new Phaser.Game(config);
