import PortalLayout from './PortalLayout';

const SECTIONS = [
  {
    links: [
      // a report is always opened from its inspection, so the report page highlights «فحوصاتي»
      { label: 'فحوصاتي', path: '/engineer/inspections', icon: 'orders', also: '/engineer/write-report' },
    ],
  },
];

const BOTTOM = [
  { label: 'إدارة الملف', path: '/engineer/profile', icon: 'office' },
  { label: 'حسابي', path: '/engineer/account', icon: 'user' },
];

export default function EngineerLayout() {
  return <PortalLayout label="حساب مهندس" sections={SECTIONS} bottom={BOTTOM} />;
}
