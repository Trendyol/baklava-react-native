// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=10307-15667
// source=src/components/DatePicker/DatePicker.tsx
// component=DatePicker
import figma from 'figma';

/**
 * `Date_input` — DatePicker'ın **tetikleyici** hâli. Sağ aksiyonlar yalnızca
 * seçili durumda görünür; tıklanınca takvim modalı açılır.
 *
 * React tarafında `DatePicker` tetikleyiciyi ve takvim modalını birlikte kapsar
 * (`DatePicker.tsx`: `Input` + `TouchableOpacity` + takvim). Tarih alanı
 * tasarımda `Input` gibi görünse de doğru bileşen `DatePicker`'dır; `Input`
 * seçilirse takvim ikonu ve açılma davranışı kaybolur.
 *
 * Eşleme **component set** seviyesindedir (`10307:15667`); variant seviyesine
 * yazılan eşlemeler Figma tarafından reddedilir.
 */
const instance = figma.selectedInstance;

const state = instance.getEnum('State', {
  Default: 'default',
  Selected: 'selected',
});

const size = instance.getEnum('Size', {
  Large: 'large',
  Medium: 'medium',
  Small: 'small',
});

const showHelper = instance.getBoolean('Helper');
const hasValue = state === 'selected';

export default {
  example: figma.code`
    <DatePicker
      value={${hasValue ? figma.code`"11/07/2022 - 19/07/2022"` : 'null'}}
      onChange={() => {}}
      label="Date Input"
      placeholder="Select Date"
      size="${
        size === 'large' ? 'large' : size === 'small' ? 'small' : 'medium'
      }"
      ${hasValue ? figma.code`multiple={true}` : ''}
      ${hasValue && showHelper ? figma.code`helpText="Helper text"` : ''}
      nameOfWeekdays={['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']}
      nameOfMonths={['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']}
      closeButtonLabel="Kapat"
      selectButtonLabel="Seç"
      firstDayOfWeek={1}
    />
  `,
  imports: ["import { DatePicker } from '@trendyol/baklava-react-native'"],
  id: 'date-input',
  metadata: { nestable: false },
};
