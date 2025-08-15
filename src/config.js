const basePath = process.cwd();
const { MODE } = require(`${basePath}/constants/blend_mode.js`);

// No need for NETWORK from HashLips — Sui doesn't need it
const { NETWORK } = require(`${basePath}/constants/network.js`);
const network = NETWORK.sui; // Custom value for clarity

// General metadata for Sui NFTs
const namePrefix = "Ashlee";
const description = "Demo NFT Project";
const baseUri = "ipfs://bafybeihsu7wq2yqxkss4wvcwbetxbhgpgfha4qoxula5xyvjjaerz7ljeu"; // Replace after uploading to IPFS

// Optional: Sui display metadata mapping (will be set in your Move contract)
const suiMetadata = {
  royalty_bps: 1000, // 10% royalties
  external_url: "https://yourwebsite.com",
  creator: "0xYourSuiAddressHere",
};

// Layer configuration for art generation
const layerConfigurations = [
  {
    growEditionSizeTo: 100, // Number of NFTs to generate
    layersOrder: [
      { name: "Background" },
      { name: "Face" },
      { name: "Eyes" },
          ],
  },
];

const shuffleLayerConfigurations = false;

const debugLogs = false;

const format = {
  width: 1024,
  height: 1024,
  smoothing: false,
};

const gif = {
  export: false,
  repeat: 0,
  quality: 100,
  delay: 500,
};

const text = {
  only: false,
  color: "#ffffff",
  size: 20,
  xGap: 40,
  yGap: 40,
  align: "left",
  baseline: "top",
  weight: "regular",
  family: "Courier",
  spacer: " => ",
};

const pixelFormat = {
  ratio: 2 / 128,
};

const background = {
  generate: false,
  brightness: "80%",
  static: false,
  default: "#000000",
};

const extraMetadata = {};

const rarityDelimiter = "#";

const uniqueDnaTorrance = 10000;

const preview = {
  thumbPerRow: 5,
  thumbWidth: 50,
  imageRatio: format.height / format.width,
  imageName: "preview.png",
};

const preview_gif = {
  numberOfImages: 5,
  order: "ASC", // ASC, DESC, MIXED
  repeat: 0,
  quality: 100,
  delay: 500,
  imageName: "preview.gif",
};

module.exports = {
  format,
  baseUri,
  description,
  background,
  uniqueDnaTorrance,
  layerConfigurations,
  rarityDelimiter,
  preview,
  shuffleLayerConfigurations,
  debugLogs,
  extraMetadata,
  pixelFormat,
  text,
  namePrefix,
  network,
  suiMetadata,
  gif,
  preview_gif,
};
