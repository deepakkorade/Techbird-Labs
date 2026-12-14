# MongoDB Setup for Techbird Labs

When `DB_DRIVER=mongodb`, the application uses the `MONGODB_URI` and `MONGODB_DB` environment variables and stores all quote enquiries, demo bookings, and brochure unlock requests in the `leads` collection.

## Recommended Indexes

Run the following in `mongosh` or MongoDB Atlas Data Explorer:

```javascript
use techbird_labs;

db.leads.createIndex({ createdAt: -1 });
db.leads.createIndex({ status: 1 });
db.leads.createIndex({ type: 1 });
db.leads.createIndex({ phone: 1 });
```

## Document Structure

```json
{
  "id": "uuid-string",
  "type": "quote | demo | brochure",
  "status": "New | Contacted | Quoted | Won | Lost",
  "name": "Business Owner Name",
  "phone": "+91-9763626413",
  "email": "owner@example.com",
  "businessType": "Manufacturing / Mechanical",
  "services": ["Custom Software / ERP", "Business Website"],
  "budgetRange": "₹50,000 - ₹1,50,000",
  "message": "Project details...",
  "attachmentName": "requirements.pdf",
  "attachmentSize": 102400,
  "preferredDate": "2026-12-20",
  "preferredSlot": "11:00 AM - 12:00 PM",
  "wizardSummary": "Manufacturing | Inventory & Billing | 11-50 team",
  "sourcePage": "/contact",
  "notes": "Follow-up notes from /admin",
  "createdAt": "2026-12-14T08:00:00.000Z",
  "updatedAt": "2026-12-14T08:00:00.000Z"
}
```
