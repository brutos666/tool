import { Service } from '@angular/core';
import { Layout } from '../components/common/Types.js';

@Service()
export class ItemLayoutService {
  getLayoutAnLabel(layout: Layout): string {
    switch (layout) {
      case Layout.Puce:
        return 'un élément de liste';
      case Layout.Metadata:
        return 'des métadonnées';
      case Layout.Section:
        return 'une section';
      case Layout.Todo:
        return 'une tâche';
      case Layout.Title:
        return 'un espace';
      case Layout.Story:
        return 'la description de la fonctionnalité';
      case Layout.Rules:
        return 'une règle';
      case Layout.Sample:
        return 'un example';
      case Layout.Question:
        return 'une question';
    }
  }

  getIntoLayout(layout: Layout): Layout {
    switch (layout) {
      case Layout.Puce:
        return Layout.Puce;
      case Layout.Metadata:
      case Layout.Section:
        return Layout.Puce;
      case Layout.Todo:
        return Layout.Todo;
      case Layout.Title:
        return Layout.Title;
      case Layout.Story:
        return Layout.Rules;
      case Layout.Rules:
        return Layout.Sample;
      case Layout.Sample:
        return Layout.Todo;
      case Layout.Question:
        return Layout.Todo;
    }
  }
  getLayoutTitle(layout: Layout): string {
    switch (layout) {
      case Layout.Puce:
        return 'Élément';
      case Layout.Metadata:
        return 'Nom du document';
      case Layout.Section:
        return 'Section';
      case Layout.Todo:
        return 'Tâche';
      case Layout.Title:
        return 'Espace';
      case Layout.Story:
        return 'Story';
      case Layout.Rules:
        return 'Règle';
      case Layout.Sample:
        return 'Example';
      case Layout.Question:
        return 'Question';
    }
  }
  getLayoutText(layout: Layout): string {
    if (layout === Layout.Metadata) {
      return 'Méta-données';
    }
    return 'Description';
  }
}
