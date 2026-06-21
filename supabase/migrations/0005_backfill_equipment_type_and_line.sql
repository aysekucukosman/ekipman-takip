-- additional_info içine gömülü "Ekipman Türü: ..." ve "Hat: ..." satırlarını
-- equipment_type / line sütunlarına taşır ve bu satırları additional_info'dan çıkarır.
-- Idempotent: equipment_type / line zaten doluysa üzerine yazmaz.

update equipment
set
  equipment_type = coalesce(
    equipment_type,
    trim((regexp_match(additional_info, '(^|\n)Ekipman Türü:\s*([^\n]*)'))[2])
  ),
  line = coalesce(
    line,
    trim((regexp_match(additional_info, '(^|\n)Hat:\s*([^\n]*)'))[2])
  ),
  additional_info = nullif(
    trim(
      regexp_replace(
        regexp_replace(
          regexp_replace(additional_info, '(^|\n)Ekipman Türü:[^\n]*', '', 'g'),
          '(^|\n)Hat:[^\n]*', '', 'g'
        ),
        '\n{2,}', E'\n', 'g'
      )
    ),
    ''
  )
where additional_info ~ '(^|\n)(Ekipman Türü|Hat):';
