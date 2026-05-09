import { TenzroClient, TESTNET_CONFIG } from "../../src/index";

const main = async () => {
  console.log("=== Tenzro Network TypeScript SDK - NFT Example ===\n");

  console.log("1. Connecting to Tenzro Network...");
  const client = new TenzroClient(TESTNET_CONFIG);

  const connected = await client.isConnected();
  console.log(`   Connected: ${connected}`);

  if (connected) {
    const chainId = await client.getChainId();
    const blockNumber = await client.getBlockNumber();
    const peers = await client.peerCount();

    console.log(`   Chain ID: ${chainId}`);
    console.log(`   Block Height: ${blockNumber}`);
    console.log(`   Peers: ${peers}\n`);
  }

  console.log("2. Set up some wallets...");
  const aliceWallet = await client.wallet.createWallet();
  const bobWallet = await client.wallet.createWallet();

  console.log(`   Alice Address: ${aliceWallet.address}`);
  console.log(`   Bob Address: ${bobWallet.address}\n`);

  // ── 3. Create an NFT collection ──────────────────────────────────────────
  console.log("3. Create an NFT collection...");
  const collection = await client
    .nft()
    .createCollection(
      "Tenzro Agents",
      "TAGENT",
      "ERC-721",
      aliceWallet.address,
    );
  console.log(`   Collection ID:   ${collection.collection_id}`);
  console.log(`   Name:            ${collection.name}`);
  console.log(`   Symbol:          ${collection.symbol}`);
  console.log(`   Standard:        ${collection.standard}`);
  console.log(`   Creator:         ${collection.creator}`);
  console.log(`   EVM Address:     ${collection.evm_address}\n`);

  // ── 4. Mint an NFT ───────────────────────────────────────────────────────
  console.log("4. Mint an NFT to Alice...");
  const mintResult = await client
    .nft()
    .mintNft(
      collection.collection_id,
      "1",
      aliceWallet.address,
      "https://jade-random-camel-702.mypinata.cloud/ipfs/bafkreiazsehjxa5yarvtm2jx6ixsa5qukxos2xhcrktg45tf7pie562bui",
    );
  console.log(`   Collection ID: ${mintResult.collection_id}`);
  console.log(`   Token ID:      ${mintResult.token_id}`);
  console.log(`   Owner:         ${mintResult.owner}`);
  console.log(`   Status:        ${mintResult.status ?? "n/a"}`);
  console.log(`   Tx Hash:       ${mintResult.tx_hash ?? "n/a"}\n`);

  // ── 5. Get NFT info (token-level) ────────────────────────────────────────
  console.log("5. Get info for the minted NFT (token-level)...");
  const nftInfo = await client
    .nft()
    .getNftInfo(collection.collection_id, mintResult.token_id);
  console.log(`   Collection ID:  ${nftInfo.collection_id}`);
  console.log(`   Token ID:       ${nftInfo.token_id ?? "n/a"}`);
  console.log(`   Name:           ${nftInfo.name ?? "n/a"}`);
  console.log(`   URI:            ${nftInfo.uri || "n/a"}`);
  console.log(`   Owner:          ${nftInfo.owner ?? "n/a"}\n`);

  // ── 6. Transfer an NFT ───────────────────────────────────────────────────
  console.log("6. Transfer the NFT from Alice to Bob...");
  const transferResult = await client
    .nft()
    .transferNft(
      collection.collection_id,
      mintResult.token_id,
      aliceWallet.address,
      bobWallet.address,
    );
  console.log(`   Tx Hash:       ${transferResult.tx_hash ?? "n/a"}`);
  console.log(`   Collection ID: ${transferResult.collection_id}`);
  console.log(`   Token ID:      ${transferResult.token_id}`);
  console.log(`   From:          ${transferResult.from}`);
  console.log(`   To:            ${transferResult.to}`);
  console.log(`   Status:        ${transferResult.status}\n`);

  console.log("=== NFT example complete ===");
};

void main();
