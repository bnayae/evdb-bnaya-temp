export type WithdrawalsInProcessViewState = Readonly<{
  account: string ,
  currency: string ,
  approvalDate: Date ,
  amount: number ,
  session: string 
}>;

export const WithdrawalsInProcessViewDefaultState: WithdrawalsInProcessViewState = {
  account: "" ,
  currency: "" ,
  approvalDate: new Date(0),
  amount: 0 ,
  session: "" 
} as const;