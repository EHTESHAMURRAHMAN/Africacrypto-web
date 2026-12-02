export type FeeTier = {
  level: string
  holding: string
  spotVolume: string
  futuresVolume: string
  maker: string
  taker: string
  kcsMaker?: string
  kcsTaker?: string
  withdrawLimit: string
}

export const spotTiers: FeeTier[] = [
  { level: 'LV0', holding: '0', spotVolume: '<50', futuresVolume: '<200', maker: '0.1%', taker: '0.1%', kcsMaker: '0.08%', kcsTaker: '0.08%', withdrawLimit: '200' },
  { level: 'LV1', holding: '1000', spotVolume: '>=50', futuresVolume: '>=200', maker: '0.09%', taker: '0.1%', kcsMaker: '0.072%', kcsTaker: '0.08%', withdrawLimit: '200' },
  { level: 'LV2', holding: '10000', spotVolume: '>=200', futuresVolume: '>=400', maker: '0.07%', taker: '0.09%', kcsMaker: '0.056%', kcsTaker: '0.072%', withdrawLimit: '200' },
  { level: 'LV3', holding: '20000', spotVolume: '>=500', futuresVolume: '>=1000', maker: '0.05%', taker: '0.08%', kcsMaker: '0.04%', kcsTaker: '0.064%', withdrawLimit: '200' },
  { level: 'LV4', holding: '30000', spotVolume: '>=1000', futuresVolume: '>=2000', maker: '0.03%', taker: '0.07%', kcsMaker: '0.024%', kcsTaker: '0.056%', withdrawLimit: '200' },
  { level: 'LV5', holding: '40000', spotVolume: '>=2000', futuresVolume: '>=3000', maker: '0%', taker: '0.07%', kcsMaker: '0%', kcsTaker: '0.056%', withdrawLimit: '500' },
  { level: 'LV6', holding: '50000', spotVolume: '>=4000', futuresVolume: '>=6000', maker: '0%', taker: '0.06%', kcsMaker: '0%', kcsTaker: '0.048%', withdrawLimit: '500' },
  { level: 'LV7', holding: '60000', spotVolume: '>=8000', futuresVolume: '>=12000', maker: '0%', taker: '0.05%', kcsMaker: '0%', kcsTaker: '0.04%', withdrawLimit: '1000' },
  { level: 'LV8', holding: '70000', spotVolume: '>=15000', futuresVolume: '>=20000', maker: '-0.005%', taker: '0.045%', kcsMaker: '-0.005%', kcsTaker: '0.036%', withdrawLimit: '1000' },
  { level: 'LV9', holding: '80000', spotVolume: '>=25000', futuresVolume: '>=40000', maker: '-0.005%', taker: '0.04%', kcsMaker: '-0.005%', kcsTaker: '0.032%', withdrawLimit: '2000' },
  { level: 'LV10', holding: '90000', spotVolume: '>=40000', futuresVolume: '>=80000', maker: '-0.005%', taker: '0.035%', kcsMaker: '-0.005%', kcsTaker: '0.028%', withdrawLimit: '2000' }
]

export const futuresTiers: FeeTier[] = [
  { level: 'LV0', holding: '0', spotVolume: '<50', futuresVolume: '<200', maker: '0.02%', taker: '0.06%', withdrawLimit: '200' },
  { level: 'LV1', holding: '1000', spotVolume: '>=50', futuresVolume: '>=200', maker: '0.015%', taker: '0.06%', withdrawLimit: '200' },
  { level: 'LV2', holding: '10000', spotVolume: '>=200', futuresVolume: '>=400', maker: '0.01%', taker: '0.06%', withdrawLimit: '200' },
  { level: 'LV3', holding: '20000', spotVolume: '>=500', futuresVolume: '>=1000', maker: '0.01%', taker: '0.05%', withdrawLimit: '200' },
  { level: 'LV4', holding: '30000', spotVolume: '>=1000', futuresVolume: '>=2000', maker: '0.01%', taker: '0.04%', withdrawLimit: '200' },
  { level: 'LV5', holding: '40000', spotVolume: '>=2000', futuresVolume: '>=3000', maker: '0%', taker: '0.04%', withdrawLimit: '500' },
  { level: 'LV6', holding: '50000', spotVolume: '>=4000', futuresVolume: '>=6000', maker: '0%', taker: '0.038%', withdrawLimit: '500' },
  { level: 'LV7', holding: '60000', spotVolume: '>=8000', futuresVolume: '>=12000', maker: '0%', taker: '0.035%', withdrawLimit: '1000' },
  { level: 'LV8', holding: '70000', spotVolume: '>=15000', futuresVolume: '>=20000', maker: '-0.003%', taker: '0.032%', withdrawLimit: '1000' },
  { level: 'LV9', holding: '80000', spotVolume: '>=25000', futuresVolume: '>=40000', maker: '-0.006%', taker: '0.03%', withdrawLimit: '2000' },
  { level: 'LV10', holding: '90000', spotVolume: '>=40000', futuresVolume: '>=80000', maker: '-0.009%', taker: '0.03%', withdrawLimit: '2000' },
  { level: 'LV11', holding: '100000', spotVolume: '>=60000', futuresVolume: '>=120000', maker: '-0.012%', taker: '0.03%', withdrawLimit: '3000' },
  { level: 'LV12', holding: '150000', spotVolume: '>=80000', futuresVolume: '>=160000', maker: '-0.015%', taker: '0.03%', withdrawLimit: '3000' }
]

export type WithdrawalFee = { symbol: string; name: string; network: string; fee: string; min: string }

export const withdrawalFees: WithdrawalFee[] = [
  { symbol: 'OXEN', name: 'Oxen', network: 'LOKI', fee: '2.000000 OXEN', min: '0.000000 OXEN' },
  { symbol: 'NRG', name: 'Energi', network: 'NRG', fee: '1 NRG', min: '1 NRG' },
  { symbol: 'FET', name: 'Fetch.Ai', network: 'ERC20', fee: '50 FET', min: '100 FET' },
  { symbol: 'XMR', name: 'Monero', network: 'XMR', fee: '0.001000 XMR', min: '0.020000 XMR' },
  { symbol: 'RIF', name: 'RIF Token', network: 'RBTC', fee: '3 RIF', min: '3 RIF' },
  { symbol: 'ANKR', name: 'Ankr Network', network: 'ERC20', fee: '450 ANKR', min: '900 ANKR' },
  { symbol: 'MTV', name: 'MultiVAC', network: 'ERC20', fee: '5000 MTV', min: '10000 MTV' },
  { symbol: 'MTV', name: 'MultiVAC', network: 'BEP20', fee: '500 MTV', min: '2400 MTV' },
  { symbol: 'CRO', name: 'Crypto.com Coin', network: 'ERC20', fee: '200 CRO', min: '250 CRO' },
  { symbol: 'CRO', name: 'Crypto.com Coin', network: 'KCC', fee: '0.8 CRO', min: '20 CRO' },
  { symbol: 'OPT', name: 'Optimus', network: 'ERC20', fee: '60.000000 OPT', min: '120.000000 OPT' },
  { symbol: 'KMD', name: 'Komodo', network: 'KMD', fee: '1 KMD', min: '5 KMD' },
  { symbol: 'RFOX', name: 'RedFox', network: 'ERC20', fee: '600 RFOX', min: '1200 RFOX' },
  { symbol: 'RFOX', name: 'RedFox', network: 'BEP20', fee: '50 RFOX', min: '100 RFOX' },
  { symbol: 'TT', name: 'ThunderCore', network: 'TT', fee: '20 TT', min: '100 TT' }
]