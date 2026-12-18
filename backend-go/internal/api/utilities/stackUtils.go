package utilities

import "slices"

type Stack[E any] struct {
	elements []E
}

func (s *Stack[E]) Push(element E) E {
	s.elements = append(s.elements, element)
	return element
}

func (s *Stack[E]) Pop() E {
	lastIndex := len(s.elements) - 1
	toDelete := s.elements[lastIndex]
	s.elements = slices.Delete(s.elements, lastIndex, lastIndex+1)
	return toDelete
}

func (s Stack[E]) Last() E {
	lastIndex := len(s.elements) - 1
	return s.elements[lastIndex]
}
