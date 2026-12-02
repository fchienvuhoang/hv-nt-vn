export const PUBLIC_QR_CODES={
 '0572':{account:'0572',owner:'HO THI TRA MY',label:'0572 – My',src:'/payments/qr-0572-v20261202.png',width:670,height:658},
 '0856':{account:'0856',owner:'TRAN THU TRAM',label:'0856 – Trâm',src:'/payments/qr-0856-v20261202.png',width:674,height:668},
} as const;
export function publicQr(account?:string|null){
 return account==='0572'||account==='0856'?PUBLIC_QR_CODES[account]:null;
}
