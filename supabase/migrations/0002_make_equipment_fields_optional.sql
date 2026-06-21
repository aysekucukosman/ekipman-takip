-- Marka, Model, Seri No ve Konum alanlarını isteğe bağlı yap.
-- Sadece "Ekipman Adı" zorunlu kalır.

alter table equipment alter column brand drop not null;
alter table equipment alter column model drop not null;
alter table equipment alter column serial_no drop not null;
alter table equipment alter column location drop not null;
