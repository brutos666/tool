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
  List,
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
  List = 'List',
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
    case View.List:
      return 'Liste';
    default:
      return '';
  }
}
function getViews() {
  return [
    { id: View.CheckList, label: getLabelView(View.CheckList) },
    { id: View.ExampleMapping, label: getLabelView(View.ExampleMapping) },
    { id: View.Specification, label: getLabelView(View.Specification) },
    { id: View.List, label: getLabelView(View.List) },
  ];
}

export { Layout, Right, Mode, View, getViews };
