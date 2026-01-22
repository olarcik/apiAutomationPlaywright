export const Endpoints = {
  Iban: {
    Sessions: '/iban/sessions',
    Transactions: '/iban/transactions',
    TransactionsConfirm: (transactionId: string) =>
      `/iban/transactions/${transactionId}/confirm`,
  },

  A2A: {
    Sessions: '/a2a/session',
    Transactions: '/a2a/init',
    TransactionsConfirm: '/a2a/confirm'
  }
};
