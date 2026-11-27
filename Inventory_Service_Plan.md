# Inventory Service — SupplyChain Marketplace

## الهدف

بعد اكتمال `ProductService` وإضافة المنتجات، الخطوة التالية هي بناء **InventoryService** لإدارة مخزون المنتجات التي يملكها المصنع.

الهدف من هذه المرحلة هو توفير منطق واضح لمعرفة الكمية المتاحة، حجز الكميات عند إنشاء طلب جملة، وتحرير الكميات المحجوزة عند إلغاء الطلب أو فشل العملية.

> **ملاحظة:** هذا الملف يصف الـBusiness Logic المقترح. أسماء الـModels والحقول النهائية يجب أن تتطابق مع الـModels الموجودة فعليًا في المشروع.

---

## 1. `setInitialStock()`

### الوظيفة

إنشاء أو تحديد الكمية الابتدائية للمخزون عند إضافة منتج جديد.

### مثال

```text
Product:
  name: iPhone 15 Case
  stock: 10000
```

يصبح لدينا سجل مخزون مرتبط بالمنتج:

```text
Product ID: 15
Quantity: 10000
Reserved: 0
Available: 10000
```

### المسؤولية

- ربط المخزون بالمنتج.
- تحديد الكمية الابتدائية.
- التأكد من أن الكمية ليست سالبة.
- منع إنشاء أكثر من سجل مخزون لنفس المنتج إذا كان التصميم يعتمد سجلًا واحدًا لكل منتج.

---

## 2. `getAvailableStock()`

### الوظيفة

إرجاع الكمية المتاحة فعليًا للطلب.

يفضل ألا نخزن `available` كقيمة مستقلة إذا كان بالإمكان حسابها من:

```text
available = quantity - reserved
```

### مثال

```text
Quantity = 10000
Reserved = 500

Available = 9500
```

### المسؤولية

- جلب مخزون المنتج.
- حساب الكمية المتاحة.
- إرجاع النتيجة للـService الذي يحتاجها، مثل `OrderService`.
- التعامل مع المنتج الذي لا يملك سجل مخزون.

---

## 3. `reserveStock()`

### الوظيفة

حجز كمية من المخزون عند إنشاء طلب جملة.

لا يعني الحجز أن البضاعة بيعت نهائيًا؛ بل يعني أن الكمية أصبحت غير متاحة لطلبات أخرى مؤقتًا.

### مثال

قبل الحجز:

```text
Quantity = 10000
Reserved = 0
Available = 10000
```

طلب التاجر:

```text
500 units
```

بعد الحجز:

```text
Quantity = 10000
Reserved = 500
Available = 9500
```

### المسؤولية

- التحقق من توفر الكمية المطلوبة.
- رفض الحجز إذا كانت الكمية غير متاحة.
- زيادة `reserved` بالكمية المطلوبة.
- تنفيذ العملية داخل Database Transaction عند الحاجة لمنع تعارض طلبين متزامنين على نفس المخزون.

### ملاحظة مهمة

لا نعتمد على:

```text
stock -= quantity
```

لحظة إنشاء الطلب.

الأفضل استخدام مفهوم **reservation** لأن الطلب قد يكون `PENDING` ثم يُقبل أو يُرفض أو يُلغى.

---

## 4. `releaseStock()`

### الوظيفة

تحرير كمية سبق حجزها وإعادتها إلى الكمية المتاحة.

تُستخدم عندما يتم إلغاء الطلب أو رفضه قبل تحويل الحجز إلى بيع فعلي.

### مثال

قبل التحرير:

```text
Quantity = 10000
Reserved = 500
Available = 9500
```

بعد تحرير 500:

```text
Quantity = 10000
Reserved = 0
Available = 10000
```

### المسؤولية

- التأكد من وجود كمية محجوزة كافية للتحرير.
- تقليل `reserved`.
- عدم السماح بأن يصبح `reserved` رقمًا سالبًا.

---

# Workflow الأساسي

بعد بناء هذه الدوال، يصبح تدفق المخزون:

```text
Create Product
      │
      ▼
setInitialStock()
      │
      ▼
Product Available
      │
      ▼
Merchant Creates Wholesale Order
      │
      ▼
getAvailableStock()
      │
      ▼
Check Requested Quantity
      │
      ▼
reserveStock()
      │
      ▼
Order Created
```

وعند إلغاء الطلب أو رفضه:

```text
Order Cancelled / Rejected
          │
          ▼
    releaseStock()
          │
          ▼
Stock Available Again
```

---

# العلاقة مع `OrderService`

`InventoryService` لا يجب أن يقرر حالة الطلب.

المسؤوليات تكون منفصلة:

```text
OrderService
    │
    ├── إنشاء الطلب
    ├── حساب الإجمالي
    ├── إدارة حالة الطلب
    │
    └── يستدعي InventoryService
              │
              ├── getAvailableStock()
              ├── reserveStock()
              └── releaseStock()
```

مثال:

```text
Merchant requests 500 units
        │
        ▼
OrderService
        │
        ├── Check MOQ
        ├── Check Product
        ├── Calculate Total
        │
        ▼
InventoryService
        │
        └── reserveStock(500)
        │
        ▼
Order created as PENDING
```

---

# حالات المخزون

```text
             ┌──────────────┐
             │   Quantity   │
             └──────┬───────┘
                    │
                    │
          ┌─────────▼─────────┐
          │      Reserved     │
          └─────────┬─────────┘
                    │
                    ▼
         Available = Quantity
                    - Reserved
```

مثال كامل:

```text
Quantity  = 10000
Reserved  = 500
Available = 9500
```

---

# ترتيب التنفيذ

نفذ الـInventoryService بهذا الترتيب:

1. `setInitialStock()`
2. `getAvailableStock()`
3. `reserveStock()`
4. `releaseStock()`

ثم نكتب الاختبارات لكل وظيفة.

بعد استقرار `InventoryService` ننتقل إلى:

```text
InventoryService
       │
       ▼
WholesaleOrderService
       │
       ▼
Manufacturer Order Management
       │
       ▼
ShipmentService
```

---

# قواعد مهمة

- لا تسمح بمخزون سالب.
- لا تسمح بـ`reserved` أكبر من `quantity`.
- لا تحسب المخزون المتاح من قيمة مخزنة قابلة للتعارض إذا كان بالإمكان حسابه.
- عمليات الحجز والتحرير التي تؤثر على طلبات متزامنة يجب أن تستخدم Database Transactions وقيودًا مناسبة.
- `InventoryService` مسؤول عن المخزون فقط، وليس عن حالة الطلب.
- `OrderService` هو الذي يستدعي `InventoryService` أثناء دورة الطلب.
