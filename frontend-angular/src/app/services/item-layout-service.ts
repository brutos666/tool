import { Service } from '@angular/core';
import { Layout } from '../components/common/Types.js';

@Service()
export class ItemLayoutService {
  getLayoutAction(layout: Layout, word: string): string {
    switch (layout) {
      case Layout.Puce:
        return `${word} d'un élément`;
      case Layout.Metadata:
        return `${word} des métadonnées`;
      case Layout.Section:
        return `${word} d'une section`;
      case Layout.List:
        return `${word} d'une liste`;
      case Layout.Todo:
        return `${word} d'une tâche`;
      case Layout.Title:
        return `${word} d'un espace`;
      case Layout.Story:
        return `${word} de la description de la fonctionnalité`;
      case Layout.Rules:
        return `${word} d'une règle`;
      case Layout.Sample:
        return `${word} d'un example`;
      case Layout.Question:
        return `${word} d'une question`;
    }
  }

  getIntoLayout(layout: Layout): Layout {
    switch (layout) {
      case Layout.Puce:
        return Layout.List;
      case Layout.Metadata:
      case Layout.Section:
        return Layout.Section;
      case Layout.List:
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
      case Layout.List:
        return 'Liste';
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
