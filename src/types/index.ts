export type Contribution = {
  memberId: number;
  status: string;
  amountPaid: number;
  totalAmount: number;
  lastPaidDate: string;
  memberName: string;
};

export type Event = {
  eventId: number;
  name: string;
  type: string;
  location: string;
  status: string;
  date: string;
  contributionAmount: number;
  poster: string;
  invitationLetter: string;
  contributions: Contribution[];
};

export type Member = {
  memberId: number;
  name: string;
  surname: string;
  email: string;
  phone: string;
  fundingStatus: string;
  joinDate: string;
  contributions: Contribution[];
}

export type Transaction = {
  transId: number;
  description: string;
  type: "Income" | "Expense";
  amount: number;
  date: string;
  paymentMethod: "Cash" | "EFT" | "Card";
  refId: number | null;
  refType: "Contribution" | "Sale" | "FundRaising" | "Other" | null;
};
