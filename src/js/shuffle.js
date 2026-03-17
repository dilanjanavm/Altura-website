import Shuffle from 'shufflejs';

function initShuffle() {
  const shuffleProjectsElement = document.getElementById('shuffle-projects');
  if (!shuffleProjectsElement) {
    return;
  }
  const shuffleProjects = new Shuffle(shuffleProjectsElement, {
    itemSelector: '#shuffle-project-item',
    sizer: null,
    delimiter: ',',
    // sizer: '#shuffle-sizer',
  });

  // Track current group
  let currentGroup = shuffleProjects.ALL_ITEMS;

  // Filter element
  function filterElement(element, group, searchText) {
    if (group !== shuffleProjects.ALL_ITEMS) {
      const dataGroups = element.getAttribute('data-groups'); // e.g. "all, group1, group2"
      const groups = dataGroups.split(',');
      if (!groups.includes(group)) {
        return false;
      }
    }
    const titleElement = element.querySelector('#shuffle-project-item-title');
    const titleText = titleElement.textContent.toLowerCase().trim();
    return titleText.indexOf(searchText) !== -1;
  }

  // Filter buttons
  const filterButtons = document.querySelectorAll('#shuffle-filter-btn');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const group = button.getAttribute('data-group');
      currentGroup = group === 'all' ? Shuffle.ALL_ITEMS : group;

      shuffleProjects.filter((element) => {
        return filterElement(
          element,
          currentGroup,
          searchInput.value.toLowerCase()
        );
      });

      filterButtons.forEach((btn) => {
        btn.classList.add('border-transparent', 'text-base-grey');
        btn.classList.remove('border-primary-orange', 'text-secondary-navy');
      });
      button.classList.remove('border-transparent', 'text-base-grey');
      button.classList.add('border-primary-orange', 'text-secondary-navy');
    });
  });

  // Search + icon toggle
  const searchInput = document.getElementById('shuffle-search-input');
  const clearButton = document.getElementById('shuffle-btn-clear');
  const iconX = clearButton.querySelector('.ph-x');
  const iconSearch = clearButton.querySelector('.ph-magnifying-glass');

  function updateIcons() {
    if (searchInput.value.trim() !== '') {
      iconX.classList.remove('hidden');
      iconSearch.classList.add('hidden');
    } else {
      iconX.classList.add('hidden');
      iconSearch.classList.remove('hidden');
    }
  }

  searchInput.addEventListener('keyup', () => {
    const searchText = searchInput.value.toLowerCase();
    shuffleProjects.filter((element) => {
      return filterElement(element, currentGroup, searchText);
    });
    updateIcons();
  });

  // Clear button handler
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    updateIcons();
    shuffleProjects.filter((element) => {
      return filterElement(element, currentGroup, '');
    });
  });

  // Initial state
  updateIcons();
}

initShuffle();
