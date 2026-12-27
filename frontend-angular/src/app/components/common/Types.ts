export type ButtonType = 'icon' | 'menu' | 'label' | 'primary' | 'ghost' | 'item-like';
export type ButtonRole = 'button' | 'menuitem';

enum Layout {
  Todo,
  Title,
  Story,
  Rules,
  Sample,
  Question,
  Metadata,
  Section,
  Puce,
}

enum Right {
  create,
  update,
  delete,
}

enum Mode {
  write,
  reorder,
  work,
}

enum View {
  Navigation = 'Nav',
  CheckList = 'Check',
  ExampleMapping = 'Example',
  Specification = 'Spec',
  Section = 'Section', // Une section est un titre, un texte, des éléments de liste et des sous-sections
  None = '',
}
function getLabelView(view: View) {
  switch (view) {
    case View.CheckList:
      return 'Check-list';
    case View.ExampleMapping:
      return 'Example mapping';
    case View.Specification:
      return 'Spécifications';
    case View.Section:
      return 'Section';
    default:
      return '';
  }
}
function getViews() {
  return [
    { id: View.CheckList, label: getLabelView(View.CheckList) },
    { id: View.ExampleMapping, label: getLabelView(View.ExampleMapping) },
    { id: View.Specification, label: getLabelView(View.Specification) },
    { id: View.Section, label: getLabelView(View.Section) },
  ];
}

export { Layout, Right, Mode, View, getViews };
