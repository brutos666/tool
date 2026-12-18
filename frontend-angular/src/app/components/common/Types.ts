export type ButtonType = 'icon' | 'menu' | 'label' | 'primary' | 'ghost' | 'item-like';
export type ButtonRole = 'button' | 'menuitem';

enum Layout {
  Todo,
  Title,
  Story,
  Rules,
  Sample,
  Question,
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
}
function getLabelView(view: View) {
  switch (view) {
    case View.CheckList:
      return 'Check-list';
    case View.ExampleMapping:
      return 'Example mapping';
    default:
      return '';
  }
}
function getViews() {
  return [
    { id: View.CheckList, label: getLabelView(View.CheckList) },
    { id: View.ExampleMapping, label: getLabelView(View.ExampleMapping) },
  ];
}

export { Layout, Right, Mode, View, getViews };
