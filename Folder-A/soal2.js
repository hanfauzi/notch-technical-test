/*
Soal 2 - Algoritma: Menggabungkan & Merangkum Event Donasi

Deskripsi: Kamu diberikan array event donasi yang tidak terurut.

Contoh Input
const events = [
  {
    donationId: "A001",
    status: "PENDING",
    timestamp: "2025-12-01T10:00:00Z",
    amount: 100
  },
  {
    donationId: "A001",
    status: "PENDING",
    timestamp: "2025-12-01T10:05:00Z",
    amount: 50
  },
  {
    donationId: "A001",
    status: "PAID",
    timestamp: "2025-12-01T11:00:00Z",
    amount: 150
  },
  {
    donationId: "B002",
    status: "FAILED",
    timestamp: "2025-12-01T09:00:00Z",
    amount: 200
  }
];

Contoh Output
[
  {
    donationId: "A001",
    latestStatus: "PAID",
    totalAmount: 300,
    history: ["PENDING", "PAID"]
  },
  {
    donationId: "B002",
    latestStatus: "FAILED",
    totalAmount: 200,
    history: ["FAILED"]
  }
]

Catatan Penting
•	Event harus diurutkan berdasarkan timestamp
•	latestStatus diambil dari timestamp paling baru
•	history:
       o	Kronologis
       o	Tidak boleh ada status berulang berturut-turut

*/
const events = [
  {
    donationId: "A001",
    status: "PENDING",
    timestamp: "2025-12-01T10:00:00Z",
    amount: 100,
  },
  {
    donationId: "A001",
    status: "PENDING",
    timestamp: "2025-12-01T10:05:00Z",
    amount: 50,
  },
  {
    donationId: "A001",
    status: "PAID",
    timestamp: "2025-12-01T11:00:00Z",
    amount: 150,
  },
  {
    donationId: "B002",
    status: "FAILED",
    timestamp: "2025-12-01T09:00:00Z",
    amount: 200,
  },
];

summarizeDonations = (events) => {
  const grouped = {};

  for (let i = 0; i < events.length; i++) {
    const event = events[i];

    if (!grouped[event.donationId]) {
      grouped[event.donationId] = [];
    }

    grouped[event.donationId].push(event);
  }

  const result = [];

  for (let donationId in grouped) {
    const eventList = grouped[donationId];

    eventList.sort((a, b) => {
      return new Date(a.timestamp) - new Date(b.timestamp);
    });

    let totalAmount = 0;
    let history = [];

    for (let j = 0; j < eventList.length; j++) {
      let currentEvent = eventList[j];

      totalAmount += currentEvent.amount;

      if (history.length === 0) {
        history.push(currentEvent.status);
      } else if (history[history.length - 1] !== currentEvent.status) {
        history.push(currentEvent.status);
      }
    }

    let latestStatus = eventList[eventList.length - 1].status;

    result.push({
      donationId: donationId,
      latestStatus: latestStatus,
      totalAmount: totalAmount,
      history: history,
    });
  }

  return result;
};

console.log(summarizeDonations(events));
