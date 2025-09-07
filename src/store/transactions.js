import { defineStore } from 'pinia'

export const useTxnStore = defineStore('txn', {
  state: () => ({
    balance: 1000000,
    transactions: [] 
  }),
  getters: {
    orderedTxns: (s) => [...s.transactions].sort((a,b) => b.createdAt - a.createdAt)
  },
  actions: {
    _recalc() {
      this.balance = this.transactions.reduce((sum, t) => sum + (t.type === 'deposit' ? t.amount : -t.amount), 1000000)
    },
    deposit(amount) {
      this.transactions.push({ id: crypto.randomUUID(), type: 'deposit', amount, createdAt: Date.now() })
      this._recalc()
    },
    withdraw(amount) {
      this.transactions.push({ id: crypto.randomUUID(), type: 'withdraw', amount, createdAt: Date.now() })
      this._recalc()
    },
    updateTxn(id, newAmount) {
      const idx = this.transactions.findIndex(t => t.id === id)
      if (idx !== -1) {
        this.transactions[idx].amount = newAmount
        this._recalc()
      }
    },
    deleteTxn(id) {
      this.transactions = this.transactions.filter(t => t.id !== id)
      this._recalc()
    },
    clearAll() {
      this.transactions = []
      this._recalc()
    }
  },
  persist: true,
})
