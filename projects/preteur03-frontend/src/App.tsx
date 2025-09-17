import { SupportedWallet, WalletId, WalletManager, WalletProvider } from '@txnlab/use-wallet-react'
import { SnackbarProvider } from 'notistack'
import { WalletMenu } from './WalletMenu'
import { getAlgodConfigFromViteEnvironment, getKmdConfigFromViteEnvironment } from './utils/network/getAlgoClientConfigs'


export default function App() {
  const algodConfig = getAlgodConfigFromViteEnvironment()

  const walletManager = new WalletManager({
    wallets: [WalletId.EXODUS, WalletId.PERA, WalletId.DEFLY],
    defaultNetwork: algodConfig.network,
    networks: {
      [algodConfig.network]: {
        algod: {
          baseServer: algodConfig.server,
          port: algodConfig.port,
          token: String(algodConfig.token),
        },
      },
    },
    options: {
      resetNetwork: true,
    },
  })

  return (
    <div className='m-0 bg-[#000000] font-sans grid min-w-screen min-h-screen justify-center p-8 pb-20 '>
      <SnackbarProvider maxSnack={3}>
        <WalletProvider manager={walletManager}>
          <WalletMenu />



        </WalletProvider>
      </SnackbarProvider>
    </div>
  )
}
