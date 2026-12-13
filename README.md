# TaskFlow API - Görev Yönetim Sistemi REST API

TaskFlow API, yazılım ekiplerinin ve şirketlerin günlük iş akışlarını dijital ortamda düzenli bir şekilde yönetebilmesi için **Node.js** ve **Express.js** kullanılarak geliştirilmiş RESTful bir arka uç (backend) servisidir. Sistem; görev oluşturma, çalışanlara atama, öncelik belirleme ve iş durumlarını anlık takip etme süreçlerini standart API uç noktaları üzerinden sunar.

---

## Kullanılan Teknolojiler

* **Node.js:** Sunucu taraflı JavaScript çalışma zamanı ortamı
* **Express.js:** REST API yönlendirme (routing) ve ara yazılım (middleware) çatısı
* **Postman:** API uç noktalarının test edilmesi ve koleksiyon yönetimi

---

## Özellikler

* **Temel CRUD Operasyonları:** Görev ekleme, tüm görevleri listeleme, ID bazlı tekil görev görüntüleme, görev güncelleme ve silme işlemleri.
* **Modüler Mimari:** Yönlendirmeler (`routes`), iş mantığı (`controllers`), ara yazılımlar (`middlewares`) ve veri katmanı (`data`) birbirinden ayrılmıştır.
* **Özel Logger Middleware:** Sunucuya gelen her HTTP isteğinin tarih/saat damgası, metodu ve URL bilgisini konsola kaydeder.
* **Hata Yönetimi:** Geçersiz URL istekleri, eksik parametreler ve bulunamayan kayıtlar için standart HTTP durum kodları (`400`, `404`) ile JSON formatında hata yanıtları döner.

---

## Proje Klasör Yapısı

```text
taskflow-api/
├── src/
│   ├── controllers/
│   │   └── taskController.js           # CRUD iş mantığı ve doğrulama kontrolleri
│   ├── data/
│   │   └── tasks.js                    # Bellek içi (in-memory) örnek görev verileri
│   ├── middlewares/
│   │   └── logger.js                   # Gelen istekleri loglayan ara yazılım
│   └── routes/
│       └── taskRoutes.js               # /tasks endpoint yönlendirmeleri
├── screenshots/                        # Postman test ekran görüntüleri
├── server.js                           # Uygulama giriş noktası ve sunucu yapılandırması
├── package.json                        # Proje bağımlılıkları ve script tanımları
├── TaskFlowAPI.postman_collection.json # Postman API test koleksiyonu
├── Proje_Tanitim_Dokumani.pdf          # Proje tanıtım ve mimari raporu
└── README.md                           # Proje ve API dokümantasyonu
```

---

## Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Bağımlılıkları Yükleyin:**
   Proje ana dizininde terminali açın ve gerekli paketleri kurun:
   ```bash
   npm install
   ```

2. **Sunucuyu Başlatın:**
   ```bash
   npm start
   ```
   Sunucu varsayılan olarak **`http://localhost:3000`** adresinde çalışmaya başlayacaktır.

---

## Veri Modeli (Task)

Sistemdeki her bir görev nesnesi aşağıdaki alanlardan oluşur:

| Alan | Tip | Zorunlu | Açıklama |
| :--- | :--- | :--- | :--- |
| `id` | Number | Otomatik | Göreve atanan benzersiz kimlik numarası |
| `title` | String | Evet | Görevin kısa başlığı |
| `description` | String | Evet | Görevin detaylı açıklaması |
| `status` | String | Hayır | Görev durumu (`pending`, `in-progress`, `completed`) - Varsayılan: `pending` |
| `priority` | String | Hayır | Öncelik seviyesi (`low`, `medium`, `high`) - Varsayılan: `medium` |
| `assignee` | String | Evet | Görevin atandığı kişinin adı |
| `createdAt` | String | Otomatik | Görevin oluşturulma tarihi (ISO 8601 formatında) |

---

## API Endpoint'leri ve Kullanım Örnekleri

### 1. Tüm Görevleri Listele
* **Metot:** `GET`
* **URL:** `/tasks`
* **Başarılı Yanıt (`200 OK`):**
```json
[
  {
    "id": 1,
    "title": "Haftalık performans raporu",
    "description": "Tamamlanan görevlerin ekip bazlı dağılımını analiz et",
    "status": "in-progress",
    "priority": "high",
    "assignee": "Mehmet Demir",
    "createdAt": "2026-12-13T10:00:00.000Z"
  }
]
```

### 2. ID'ye Göre Tek Bir Görev Getir
* **Metot:** `GET`
* **URL:** `/tasks/:id`
* **Başarılı Yanıt (`200 OK`):** İlgili görevin JSON nesnesi döner.
* **Hata Yanıtı (`404 Not Found`):**
```json
{
  "error": "Görev bulunamadı."
}
```

### 3. Yeni Görev Oluştur
* **Metot:** `POST`
* **URL:** `/tasks`
* **İstek Gövdesi (Request Body - JSON):**
```json
{
  "title": "Postman Test Görevi",
  "description": "Yeni görev oluşturma kontrolü",
  "priority": "high",
  "assignee": "Yaren"
}
```
* **Başarılı Yanıt (`201 Created`):** Oluşturulan yeni görev nesnesi `id` ve `createdAt` alanları eklenmiş olarak döner.
* **Hata Yanıtı (`400 Bad Request`):** Zorunlu alanlar eksikse döner.

### 4. Mevcut Görevi Güncelle
* **Metot:** `PUT`
* **URL:** `/tasks/:id`
* **İstek Gövdesi (Request Body - JSON):**
```json
{
  "status": "completed"
}
```
* **Başarılı Yanıt (`200 OK`):** Güncellenmiş görev nesnesi döner.
* **Hata Yanıtı (`404 Not Found`):** Belirtilen ID'de görev yoksa döner.

### 5. Görevi Sil
* **Metot:** `DELETE`
* **URL:** `/tasks/:id`
* **Başarılı Yanıt (`200 OK`):**
```json
{
  "message": "Görev başarıyla silindi.",
  "deletedTask": {
    "id": 2,
    "title": "Sunucu güvenlik ayarları"
  }
}
```
* **Hata Yanıtı (`404 Not Found`):** Silinecek görev bulunamazsa döner.

---

## API Testleri (Postman)

Proje ana dizininde yer alan **`TaskFlowAPI.postman_collection.json`** dosyası Postman uygulamasına **Import** edilerek tüm uç noktalar doğrudan test edilebilir. Ayrıca gerçekleştirilen testlere ait ekran görüntüleri **`screenshots/`** klasörü içerisinde yer almaktadır.

---

## Geliştirici

* **Ad Soyad:** Zeliha Yaren Türk
* **GitHub:** [turkyaren](https://github.com/turkyaren)
