"use client";

import { useMemo, useState } from "react";

type TransactionType = "expense" | "income";
type Language = "vi" | "en";

type Fund = {
  id: string;
  name: string;
  description: string;
};

type Transaction = {
  id: number;
  type: TransactionType;
  amount: number;
  fundId: string;
  description: string;
  createdAt: string;
};

const translations = {
  en: {
    dashboard: "Dashboard",
    transactions: "Transactions",
    aiCoach: "AI Coach",
    budgets: "Budgets",
    debtPlan: "Debt Plan",
    smartSplit: "Smart Split",
    paperTrading: "Paper Trading",
    settings: "Settings",

    goodEvening: "Good Evening",
    subtitle: "Your financial operating system.",
    addTransaction: "Add Transaction",

    transaction: "Transaction",
    addTransactionTitle: "Add transaction",
    transactionSubtitle:
      "Tell Atlas what happened with your money.",
    close: "Close",

    type: "Type",
    expense: "Expense",
    income: "Income",
    amount: "Amount",
    description: "Description",
    descriptionPlaceholder:
      "e.g. watched a movie with friends",

    fund: "Fund",
    fundAutoDescription:
      "Atlas will automatically assign this transaction to the most relevant fund.",
    noFunds:
      "Create a Fund first. Atlas needs your financial structure before it can classify transactions.",

    createFund: "Create Fund",
    createFundTitle: "Create a new Fund",
    createFundSubtitle:
      "Define your own financial space. Atlas will learn how to classify transactions into it.",

    fundName: "Fund name",
    fundNamePlaceholder:
      "e.g. Entertainment",
    fundPurpose: "What is this Fund for?",
    fundPurposePlaceholder:
      "e.g. Movies, games, concerts and activities with friends",

    cancel: "Cancel",
    saveTransaction: "Save Transaction",

    totalBalance: "Total Balance",
    balanceDescription:
      "Your current financial position",
    atlasInsights: "Atlas Insights",
    insightText:
      "Build clarity before making your next financial decision.",

    incomeLabel: "Income",
    expensesLabel: "Expenses",
    savingsRate: "Savings Rate",

    financialHealth: "Financial Health",
    atlasScore: "Atlas Score",
    spending: "Spending",
    saving: "Saving",
    activity: "Activity",
    needsAttention: "Needs attention",
    underControl: "Under control",
    healthy: "Healthy",
    needsImprovement: "Needs improvement",
    transactionsCount: "transactions",

    financialStructure: "Financial Structure",
    yourFunds: "Your Funds",
    noFundsCreated:
      "You have not created any Funds yet.",
    createFirstFund:
      "Create your first Fund to give Atlas a financial structure.",

    financialActivity: "Financial Activity",
    recentTransactions: "Recent Transactions",
    noTransactions: "No transactions yet.",
    addFirstTransaction:
      "Add your first transaction to start building your financial picture.",

    aiAssigned: "Atlas assigned",
    unknownFund: "Unassigned",

    fundCreated: "Fund created",

    financialFeed: "Financial Feed",
    yourFinancialActivity: "Your financial activity",
    feedDescription:
      "Atlas turns your financial activity into a timeline.",
    live: "Live",
    noActivity: "No activity yet.",
    feedEmptyDescription:
      "Add your first transaction to start building your Financial Feed.",

    incomeRecorded: "Income recorded",
    spendingRecorded: "Spending recorded",
    assignedToFund: "Assigned to Fund",
    recordedIncome: "Income",

    justNow: "Just now",
  },

  vi: {
    dashboard: "Tổng quan",
    transactions: "Giao dịch",
    aiCoach: "AI Coach",
    budgets: "Ngân sách",
    debtPlan: "Kế hoạch nợ",
    smartSplit: "Smart Split",
    paperTrading: "Paper Trading",
    settings: "Cài đặt",

    goodEvening: "Chào buổi tối",
    subtitle: "Hệ điều hành tài chính của bạn.",
    addTransaction: "Thêm giao dịch",

    transaction: "Giao dịch",
    addTransactionTitle: "Thêm giao dịch",
    transactionSubtitle:
      "Cho Atlas biết điều gì đã xảy ra với tiền của bạn.",
    close: "Đóng",

    type: "Loại",
    expense: "Chi tiêu",
    income: "Thu nhập",
    amount: "Số tiền",
    description: "Mô tả",
    descriptionPlaceholder:
      "VD: đi xem phim với bạn",

    fund: "Quỹ",
    fundAutoDescription:
      "Atlas sẽ tự động phân giao dịch vào quỹ phù hợp nhất.",
    noFunds:
      "Hãy tạo Fund trước. Atlas cần cấu trúc tài chính của bạn để có thể tự phân loại giao dịch.",

    createFund: "Tạo Fund",
    createFundTitle: "Tạo Fund mới",
    createFundSubtitle:
      "Tự định nghĩa một không gian tài chính. Atlas sẽ học cách phân loại giao dịch vào Fund này.",

    fundName: "Tên Fund",
    fundNamePlaceholder:
      "VD: Giải trí",
    fundPurpose: "Fund này dùng cho việc gì?",
    fundPurposePlaceholder:
      "VD: Xem phim, game, concert và các hoạt động với bạn bè",

    cancel: "Hủy",
    saveTransaction: "Lưu giao dịch",

    totalBalance: "Số dư hiện tại",
    balanceDescription:
      "Tình hình tài chính hiện tại của bạn",
    atlasInsights: "Atlas Insights",
    insightText:
      "Hiểu rõ tình hình trước khi đưa ra quyết định tài chính tiếp theo.",

    incomeLabel: "Thu nhập",
    expensesLabel: "Chi tiêu",
    savingsRate: "Tỷ lệ tiết kiệm",

    financialHealth: "Sức khỏe tài chính",
    atlasScore: "Điểm Atlas",
    spending: "Chi tiêu",
    saving: "Tiết kiệm",
    activity: "Hoạt động",
    needsAttention: "Cần chú ý",
    underControl: "Đang kiểm soát tốt",
    healthy: "Tốt",
    needsImprovement: "Có thể cải thiện",
    transactionsCount: "giao dịch",

    financialStructure: "Cấu trúc tài chính",
    yourFunds: "Các Fund của bạn",
    noFundsCreated:
      "Bạn chưa tạo Fund nào.",
    createFirstFund:
      "Tạo Fund đầu tiên để Atlas hiểu cấu trúc tài chính của bạn.",

    financialActivity: "Hoạt động tài chính",
    recentTransactions: "Giao dịch gần đây",
    noTransactions: "Chưa có giao dịch.",
    addFirstTransaction:
      "Thêm giao dịch đầu tiên để bắt đầu xây dựng bức tranh tài chính của bạn.",

    aiAssigned: "Atlas đã phân vào",
    unknownFund: "Chưa phân loại",

    fundCreated: "Đã tạo Fund",

    financialFeed: "Dòng hoạt động",
    yourFinancialActivity: "Hoạt động tài chính",
    feedDescription:
      "Atlas biến các hoạt động tài chính thành một dòng thời gian.",
    live: "Trực tiếp",
    noActivity: "Chưa có hoạt động.",
    feedEmptyDescription:
      "Thêm giao dịch đầu tiên để bắt đầu xây dựng Financial Feed.",

    incomeRecorded: "Thu nhập được ghi nhận",
    spendingRecorded: "Khoản chi được ghi nhận",
    assignedToFund: "Đã phân loại vào Fund",
    recordedIncome: "Thu nhập",

    justNow: "Vừa xong",
  },
};

export default function Home() {
  // ==================================================
  // LANGUAGE
  // ==================================================

  const [language, setLanguage] =
    useState<Language>("en");

  const t = translations[language];

  // ==================================================
  // TRANSACTION FORM
  // ==================================================

  const [isFormOpen, setIsFormOpen] =
    useState(false);

  const [transactionType, setTransactionType] =
    useState<TransactionType>("expense");

  const [amount, setAmount] =
    useState("");

  const [description, setDescription] =
    useState("");

  // ==================================================
  // FUND SYSTEM
  // ==================================================

  const [funds, setFunds] =
    useState<Fund[]>([]);

  const [isCreateFundOpen, setIsCreateFundOpen] =
    useState(false);

  const [newFundName, setNewFundName] =
    useState("");

  const [newFundDescription, setNewFundDescription] =
    useState("");

  // ==================================================
  // TRANSACTIONS
  // ==================================================

  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  // ==================================================
  // FINANCIAL CALCULATIONS
  // ==================================================

  const totalIncome = useMemo(() => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "income"
      )
      .reduce(
        (total, transaction) =>
          total + transaction.amount,
        0
      );
  }, [transactions]);

  const totalExpenses = useMemo(() => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "expense"
      )
      .reduce(
        (total, transaction) =>
          total + transaction.amount,
        0
      );
  }, [transactions]);

  const balance =
    totalIncome - totalExpenses;

  const savingsRate =
    totalIncome > 0
      ? Math.round(
          ((totalIncome - totalExpenses) /
            totalIncome) *
            100
        )
      : 0;

  /*
   * IMPORTANT:
   * Không có transaction = chưa đủ dữ liệu
   * => Financial Health phải là 0.
   */
  const financialHealth =
    transactions.length === 0
      ? 0
      : Math.round(
          Math.max(
            0,
            Math.min(
              100,
              50 +
                savingsRate * 0.4 +
                (totalExpenses <= totalIncome
                  ? 10
                  : 0)
            )
          )
        );

  // ==================================================
  // HELPERS
  // ==================================================

  function formatMoney(value: number) {
    return `₫${value.toLocaleString("vi-VN")}`;
  }

  function getFund(fundId: string) {
    return funds.find(
      (fund) => fund.id === fundId
    );
  }

  function getFundName(fundId: string) {
    return (
      getFund(fundId)?.name ||
      t.unknownFund
    );
  }

  function formatDateTime(dateString: string) {
    const date = new Date(dateString);

    return new Intl.DateTimeFormat(
      language === "vi"
        ? "vi-VN"
        : "en-US",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    ).format(date);
  }

  // ==================================================
  // SIMPLE AI FUND CLASSIFICATION
  // ==================================================

  function classifyTransaction(
    transactionDescription: string
  ) {
    if (funds.length === 0) {
      return "";
    }

    const text =
      transactionDescription
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let bestFund: Fund | null = null;
    let bestScore = 0;

    for (const fund of funds) {
      const fundText =
        `${fund.name} ${fund.description}`
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");

      const words = fundText
        .split(/[\s,.;:!?()-]+/)
        .filter(
          (word) => word.length >= 3
        );

      let score = 0;

      for (const word of words) {
        if (text.includes(word)) {
          score += word.length >= 5 ? 3 : 1;
        }
      }

      const keywordGroups = [
        {
          keywords: [
            "movie",
            "cinema",
            "film",
            "game",
            "gaming",
            "concert",
            "entertainment",
            "xem phim",
            "giai tri",
            "phim",
            "game",
          ],
        },
        {
          keywords: [
            "food",
            "restaurant",
            "coffee",
            "cafe",
            "meal",
            "dinner",
            "lunch",
            "an",
            "uong",
            "nha hang",
            "ca phe",
          ],
        },
        {
          keywords: [
            "grab",
            "taxi",
            "bus",
            "fuel",
            "transport",
            "transportation",
            "di lai",
            "xe",
            "xang",
          ],
        },
        {
          keywords: [
            "rent",
            "electricity",
            "internet",
            "water",
            "housing",
            "bill",
            "tien dien",
            "tien nuoc",
            "tien nha",
          ],
        },
        {
          keywords: [
            "book",
            "course",
            "school",
            "education",
            "study",
            "hoc",
            "sach",
            "khoa hoc",
          ],
        },
        {
          keywords: [
            "hotel",
            "flight",
            "trip",
            "travel",
            "vacation",
            "du lich",
            "khach san",
            "may bay",
          ],
        },
        {
          keywords: [
            "shopping",
            "clothes",
            "clothing",
            "electronics",
            "mua sam",
            "quan ao",
            "dien thoai",
          ],
        },
        {
          keywords: [
            "medicine",
            "doctor",
            "hospital",
            "health",
            "healthcare",
            "thuoc",
            "bac si",
            "benh vien",
            "suc khoe",
          ],
        },
      ];

      for (const group of keywordGroups) {
        const matched =
          group.keywords.some((keyword) =>
            text.includes(
              keyword
                .normalize("NFD")
                .replace(
                  /[\u0300-\u036f]/g,
                  ""
                )
            )
          );

        if (matched) {
          const groupMatched =
            group.keywords.some((keyword) =>
              fundText.includes(
                keyword
                  .normalize("NFD")
                  .replace(
                    /[\u0300-\u036f]/g,
                    ""
                  )
              )
            );

          if (groupMatched) {
            score += 8;
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestFund = fund;
      }
    }

    return bestFund?.id || "";
  }
// ==================================================
// DELETE FUND
// ==================================================

function handleDeleteFund(fundId: string) {
  setFunds((currentFunds) =>
    currentFunds.filter(
      (fund) => fund.id !== fundId
    )
  );
}
  // ==================================================
  // CREATE FUND
  // ==================================================

  function handleCreateFund() {
    const name =
      newFundName.trim();

    const fundDescription =
      newFundDescription.trim();

    if (!name) {
      return;
    }

    const newFund: Fund = {
      id: `fund-${Date.now()}`,
      name,
      description:
        fundDescription ||
        "Custom financial fund",
    };

    setFunds((currentFunds) => [
      ...currentFunds,
      newFund,
    ]);

    setNewFundName("");
    setNewFundDescription("");
    setIsCreateFundOpen(false);
  }

  // ==================================================
  // SAVE TRANSACTION
  // ==================================================

  function handleSaveTransaction() {
    const numericAmount =
      Number(amount);

    if (
      !amount ||
      Number.isNaN(numericAmount) ||
      numericAmount <= 0
    ) {
      return;
    }

    const assignedFundId =
      classifyTransaction(description);

    const fallbackFund =
      funds.length === 1
        ? funds[0].id
        : "";

    const finalFundId =
      assignedFundId || fallbackFund;

    const newTransaction: Transaction = {
      id: Date.now(),
      type: transactionType,
      amount: numericAmount,
      fundId: finalFundId,
      description:
        description.trim() ||
        "No description",
      createdAt: new Date().toISOString(),
    };

    setTransactions((current) => [
      newTransaction,
      ...current,
    ]);

    setAmount("");
    setDescription("");
    setTransactionType("expense");
    setIsFormOpen(false);
  }

  // ==================================================
  // UI
  // ==================================================

  return (
    <main className="min-h-screen bg-[#09090b] text-white">

      <div className="flex min-h-screen">

        {/* ==================================================
            SIDEBAR
        ================================================== */}

        <aside className="hidden w-64 border-r border-white/10 bg-[#09090b] p-6 md:block">

          <div className="mb-10">

            <h1 className="text-2xl font-semibold tracking-tight">
              ATLAS
            </h1>

            <p className="mt-1 text-[10px] font-medium tracking-[0.25em] text-zinc-500">
              FINANCE AI
            </p>

          </div>

          <nav className="space-y-1">

            {[
              t.dashboard,
              t.transactions,
              t.aiCoach,
              t.budgets,
              t.debtPlan,
              t.smartSplit,
              t.paperTrading,
            ].map((item, index) => (

              <button
                key={item}
                className={
                  index === 0
                    ? "w-full rounded-xl bg-white/[0.08] px-4 py-3 text-left text-sm font-medium"
                    : "w-full rounded-xl px-4 py-3 text-left text-sm text-zinc-500 transition hover:bg-white/[0.04] hover:text-white"
                }
              >
                {item}
              </button>

            ))}

          </nav>

          <div className="mt-8 border-t border-white/10 pt-5">

            <button className="w-full rounded-xl px-4 py-3 text-left text-sm text-zinc-500 transition hover:bg-white/[0.04] hover:text-white">
              {t.settings}
            </button>

          </div>

        </aside>

        {/* ==================================================
            MAIN
        ================================================== */}

        <section className="min-w-0 flex-1 p-6 md:p-10">

          {/* ==================================================
              HEADER
          ================================================== */}

          <header className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

            <div>

              <p className="text-sm text-zinc-500">
                {t.goodEvening}
              </p>

              <h2 className="mt-2 text-4xl font-semibold tracking-tight">
                TM
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
                {t.subtitle}
              </p>

            </div>

            <div className="flex items-center gap-3">

              {/* LANGUAGE */}

              <div className="flex rounded-xl border border-white/10 bg-white/[0.03] p-1">

                <button
                  onClick={() =>
                    setLanguage("en")
                  }
                  className={
                    language === "en"
                      ? "rounded-lg bg-white px-3 py-2 text-xs font-medium text-black"
                      : "rounded-lg px-3 py-2 text-xs text-zinc-500 hover:text-white"
                  }
                >
                  EN
                </button>

                <button
                  onClick={() =>
                    setLanguage("vi")
                  }
                  className={
                    language === "vi"
                      ? "rounded-lg bg-white px-3 py-2 text-xs font-medium text-black"
                      : "rounded-lg px-3 py-2 text-xs text-zinc-500 hover:text-white"
                  }
                >
                  VI
                </button>

              </div>

              <button
                onClick={() =>
                  setIsFormOpen(true)
                }
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                + {t.addTransaction}
              </button>

            </div>

          </header>

          {/* ==================================================
              ADD TRANSACTION
          ================================================== */}

          {isFormOpen && (

            <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                    {t.transaction}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold">
                    {t.addTransactionTitle}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    {t.transactionSubtitle}
                  </p>

                </div>

                <button
                  onClick={() =>
                    setIsFormOpen(false)
                  }
                  className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
                >
                  {t.close}
                </button>

              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">

                {/* TYPE */}

                <div>

                  <label className="mb-2 block text-xs text-zinc-500">
                    {t.type}
                  </label>

                  <select
                    value={transactionType}
                    onChange={(event) =>
                      setTransactionType(
                        event.target.value as TransactionType
                      )
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none focus:border-white/30"
                  >

                    <option value="expense">
                      {t.expense}
                    </option>

                    <option value="income">
                      {t.income}
                    </option>

                  </select>

                </div>

                {/* AMOUNT */}

                <div>

                  <label className="mb-2 block text-xs text-zinc-500">
                    {t.amount}
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(event) =>
                      setAmount(
                        event.target.value
                      )
                    }
                    placeholder="0"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-white/30"
                  />

                </div>

                {/* FUND */}

                <div className="md:col-span-2">

                  <div className="flex items-center justify-between">

                    <label className="mb-2 block text-xs text-zinc-500">
                      {t.fund}
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        setIsCreateFundOpen(true)
                      }
                      className="mb-2 text-xs text-zinc-400 transition hover:text-white"
                    >
                      + {t.createFund}
                    </button>

                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#09090b] px-4 py-4">

                    {funds.length === 0 ? (

                      <div>

                        <p className="text-sm text-zinc-400">
                          {t.noFunds}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            setIsCreateFundOpen(true)
                          }
                          className="mt-3 text-sm font-medium text-white underline underline-offset-4"
                        >
                          + {t.createFund}
                        </button>

                      </div>

                    ) : (

                      <div className="flex items-center justify-between gap-4">

                        <div>

                          <p className="text-sm text-white">
                            Atlas AI Classification
                          </p>

                          <p className="mt-1 text-xs leading-5 text-zinc-600">
                            {t.fundAutoDescription}
                          </p>

                        </div>

                        <div className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
                          AI
                        </div>

                      </div>

                    )}

                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="md:col-span-2">

                  <label className="mb-2 block text-xs text-zinc-500">
                    {t.description}
                  </label>

                  <input
                    type="text"
                    value={description}
                    onChange={(event) =>
                      setDescription(
                        event.target.value
                      )
                    }
                    placeholder={
                      t.descriptionPlaceholder
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-white/30"
                  />

                  {description &&
                    funds.length > 0 && (

                      <p className="mt-2 text-xs text-zinc-600">

                        {t.aiAssigned}:{" "}

                        {(() => {

                          const id =
                            classifyTransaction(
                              description
                            );

                          return id
                            ? getFundName(id)
                            : t.unknownFund;

                        })()}

                      </p>

                    )}

                </div>

              </div>

              <div className="mt-6 flex justify-end">

                <button
                  onClick={
                    handleSaveTransaction
                  }
                  disabled={
                    !amount ||
                    funds.length === 0
                  }
                  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {t.saveTransaction}
                </button>

              </div>

            </section>

          )}

          {/* ==================================================
              CREATE FUND MODAL
          ================================================== */}

          {isCreateFundOpen && (

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">

              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111113] p-6 shadow-2xl">

                <div className="flex items-start justify-between">

                  <div>

                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                      {t.financialStructure}
                    </p>

                    <h3 className="mt-2 text-xl font-semibold">
                      {t.createFundTitle}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">
                      {t.createFundSubtitle}
                    </p>

                  </div>

                  <button
                    onClick={() => {
                      setIsCreateFundOpen(false);
                      setNewFundName("");
                      setNewFundDescription("");
                    }}
                    className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
                  >
                    {t.close}
                  </button>

                </div>

                <div className="mt-7 space-y-5">

                  <div>

                    <label className="mb-2 block text-xs text-zinc-500">
                      {t.fundName}
                    </label>

                    <input
                      type="text"
                      value={newFundName}
                      onChange={(event) =>
                        setNewFundName(
                          event.target.value
                        )
                      }
                      placeholder={
                        t.fundNamePlaceholder
                      }
                      autoFocus
                      className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-white/30"
                    />

                  </div>

                  <div>

                    <label className="mb-2 block text-xs text-zinc-500">
                      {t.fundPurpose}
                    </label>

                    <textarea
                      value={
                        newFundDescription
                      }
                      onChange={(event) =>
                        setNewFundDescription(
                          event.target.value
                        )
                      }
                      placeholder={
                        t.fundPurposePlaceholder
                      }
                      rows={4}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-white/30"
                    />

                  </div>

                </div>

                <div className="mt-7 flex gap-3">

                  <button
                    type="button"
                    onClick={() => {
                      setIsCreateFundOpen(false);
                      setNewFundName("");
                      setNewFundDescription("");
                    }}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
                  >
                    {t.cancel}
                  </button>

                  <button
                    type="button"
                    onClick={
                      handleCreateFund
                    }
                    disabled={
                      !newFundName.trim()
                    }
                    className="flex-1 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {t.createFund}
                  </button>

                </div>

              </div>

            </div>

          )}

          {/* ==================================================
              HERO
          ================================================== */}

          <section className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 md:p-8">

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.totalBalance}
                </p>

                <p className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                  {formatMoney(balance)}
                </p>

                <p className="mt-3 text-sm text-zinc-500">
                  {t.balanceDescription}
                </p>

              </div>

              <div className="max-w-xs">

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.atlasInsights}
                </p>

                <p className="mt-3 text-lg font-medium">
                  {t.insightText}
                </p>

              </div>

            </div>

          </section>

          {/* ==================================================
              CORE METRICS
          ================================================== */}

          <section className="mt-6 grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

              <p className="text-xs text-zinc-500">
                {t.incomeLabel}
              </p>

              <p className="mt-3 text-2xl font-semibold">
                {formatMoney(totalIncome)}
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

              <p className="text-xs text-zinc-500">
                {t.expensesLabel}
              </p>

              <p className="mt-3 text-2xl font-semibold">
                {formatMoney(totalExpenses)}
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

              <p className="text-xs text-zinc-500">
                {t.savingsRate}
              </p>

              <p className="mt-3 text-2xl font-semibold">
                {savingsRate}%
              </p>

            </div>

          </section>

          {/* ==================================================
              FINANCIAL HEALTH
          ================================================== */}

          <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.financialHealth}
                </p>

                <p className="mt-3 text-3xl font-semibold">

                  {financialHealth}

                  <span className="ml-1 text-base text-zinc-600">
                    /100
                  </span>

                </p>

              </div>

              <p className="text-xs text-zinc-600">
                {t.atlasScore}
              </p>

            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">

              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{
                  width: `${financialHealth}%`,
                }}
              />

            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">

              <div>

                <p className="text-xs text-zinc-600">
                  {t.spending}
                </p>

                <p className="mt-1 text-sm">

                  {transactions.length === 0
                    ? "—"
                    : totalExpenses >
                        totalIncome
                      ? t.needsAttention
                      : t.underControl}

                </p>

              </div>

              <div>

                <p className="text-xs text-zinc-600">
                  {t.saving}
                </p>

                <p className="mt-1 text-sm">

                  {transactions.length === 0
                    ? "—"
                    : savingsRate >= 20
                      ? t.healthy
                      : t.needsImprovement}

                </p>

              </div>

              <div>

                <p className="text-xs text-zinc-600">
                  {t.activity}
                </p>

                <p className="mt-1 text-sm">
                  {transactions.length}{" "}
                  {t.transactionsCount}
                </p>

              </div>

            </div>

          </section>

          {/* ==================================================
              FUNDS
          ================================================== */}

          <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.financialStructure}
                </p>

                <h3 className="mt-2 text-lg font-semibold">
                  {t.yourFunds}
                </h3>

              </div>

              <button
                onClick={() =>
                  setIsCreateFundOpen(true)
                }
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                + {t.createFund}
              </button>

            </div>

            {funds.length === 0 ? (

              <div className="mt-6 rounded-xl border border-dashed border-white/10 p-8 text-center">

                <p className="text-sm text-zinc-500">
                  {t.noFundsCreated}
                </p>

                <p className="mt-2 text-xs text-zinc-700">
                  {t.createFirstFund}
                </p>

                <button
                  onClick={() =>
                    setIsCreateFundOpen(true)
                  }
                  className="mt-5 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-black"
                >
                  + {t.createFund}
                </button>

              </div>

            ) : (

              <div className="mt-6 grid gap-3 md:grid-cols-2">

              {funds.map((fund) => (

  <div
    key={fund.id}
    className="rounded-xl border border-white/5 bg-white/[0.025] p-4 transition hover:border-white/10 hover:bg-white/[0.04]"
  >

    <div className="flex items-start justify-between gap-4">

      <div className="min-w-0">

        <p className="text-sm font-medium">
          {fund.name}
        </p>

        <p className="mt-2 text-xs leading-5 text-zinc-600">
          {fund.description}
        </p>

      </div>

      <button
        type="button"
        onClick={() => {
          setFunds((currentFunds) =>
            currentFunds.filter(
              (currentFund) =>
                currentFund.id !== fund.id
            )
          );
        }}
        className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-[10px] font-medium text-zinc-500 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
      >
        {language === "vi" ? "Xóa" : "Delete"}
      </button>

    </div>

  </div>

))}

              </div>

            )}

          </section>

          {/* ==================================================
              FINANCIAL FEED / TIMELINE
          ================================================== */}

          <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.financialFeed}
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {t.yourFinancialActivity}
                </h3>

                <p className="mt-2 text-sm text-zinc-600">
                  {t.feedDescription}
                </p>

              </div>

              <span className="hidden text-xs text-zinc-600 md:block">
                {t.live}
              </span>

            </div>

            <div className="mt-7">

              {transactions.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-white/10 p-8">

                  <p className="text-sm text-zinc-500">
                    {t.noActivity}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-zinc-700">
                    {t.feedEmptyDescription}
                  </p>

                </div>

              ) : (

                <div className="relative">

                  {/* Timeline line */}

                  <div className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10" />

                  <div className="space-y-7">

                    {transactions.map(
                      (transaction) => (

                        <div
                          key={transaction.id}
                          className="relative flex gap-5"
                        >

                          {/* Timeline dot */}

                          <div className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#09090b]">

                            <div className="h-1.5 w-1.5 rounded-full bg-white" />

                          </div>

                          {/* Activity */}

                          <div className="min-w-0 flex-1">

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                              <div className="min-w-0">

                                <p className="text-sm font-medium">

                                  {transaction.type ===
                                  "income"
                                    ? t.incomeRecorded
                                    : t.spendingRecorded}

                                </p>

                                <p className="mt-1 text-xs leading-5 text-zinc-600">

                                  {getFundName(
                                    transaction.fundId
                                  )}

                                  {" · "}

                                  {transaction.description}

                                </p>

                              </div>

                              <p
                                className={
                                  transaction.type ===
                                  "income"
                                    ? "shrink-0 text-sm font-medium text-white"
                                    : "shrink-0 text-sm font-medium text-zinc-400"
                                }
                              >

                                {transaction.type ===
                                "income"
                                  ? "+"
                                  : "-"}

                                {formatMoney(
                                  transaction.amount
                                )}

                              </p>

                            </div>

                            {/* DATE + TIME */}

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-zinc-600">

                              <span>
                                {formatDateTime(
                                  transaction.createdAt
                                )}
                              </span>

                              <span>
                                ·
                              </span>

                              <span>
                                Atlas AI
                              </span>

                              <span>
                                ·
                              </span>

                              <span>
                                {transaction.type ===
                                "expense"
                                  ? t.assignedToFund
                                  : t.recordedIncome}
                              </span>

                            </div>

                          </div>

                        </div>

                      )
                    )}

                  </div>

                </div>

              )}

            </div>

          </section>

          {/* ==================================================
              RECENT TRANSACTIONS
          ================================================== */}

          <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.financialActivity}
                </p>

                <h3 className="mt-2 text-lg font-semibold">
                  {t.recentTransactions}
                </h3>

              </div>

              <p className="text-xs text-zinc-600">
                {transactions.length}
              </p>

            </div>

            <div className="mt-6 space-y-2">

              {transactions.length === 0 ? (

                <div className="rounded-xl border border-dashed border-white/10 p-8 text-center">

                  <p className="text-sm text-zinc-500">
                    {t.noTransactions}
                  </p>

                  <p className="mt-1 text-xs text-zinc-700">
                    {t.addFirstTransaction}
                  </p>

                </div>

              ) : (

                transactions.map(
                  (transaction) => (

                    <div
                      key={transaction.id}
                      className="rounded-xl bg-white/[0.03] px-4 py-4"
                    >

                      <div className="flex items-start justify-between gap-4">

                        <div className="min-w-0">

                          <p className="truncate text-sm font-medium">
                            {transaction.description}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-2">

                            <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-zinc-500">
                              {getFundName(
                                transaction.fundId
                              )}
                            </span>

                            <p className="text-xs text-zinc-600">
                              {transaction.type ===
                              "income"
                                ? t.income
                                : t.expense}
                            </p>

                          </div>

                          {/* DATE + TIME */}

                          <p className="mt-2 text-[10px] text-zinc-700">
                            {formatDateTime(
                              transaction.createdAt
                            )}
                          </p>

                        </div>

                        <p className="ml-4 shrink-0 text-sm font-medium">

                          {transaction.type ===
                          "income"
                            ? "+"
                            : "-"}

                          {formatMoney(
                            transaction.amount
                          )}

                        </p>

                      </div>

                    </div>

                  )
                )

              )}

            </div>

          </section>

        </section>

      </div>

    </main>
  );
}