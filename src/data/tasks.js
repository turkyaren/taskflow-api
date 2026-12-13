let tasks = [
  {
    id: 1,
    title: "Haftalık performans raporu",
    description: "Ekibin haftalik calisma verilerini ve tamamlanan isleri raporlama",
    status: "in-progress",
    priority: "medium",
    assignee: "Ahmet Yılmaz",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Sunucu güvenlik ayarları",
    description: "Yetkisiz erisimleri engellemek icin guvenlik kurallarini guncelleme",
    status: "pending",
    priority: "high",
    assignee: "Zeynep Kaya",
    createdAt: new Date().toISOString()
  }
];

module.exports = tasks;
