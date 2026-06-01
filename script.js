const { useState } = React;

function App() {
  const [name, setName] = useState('');

  // 1. Image component
  const imgElement = React.createElement('img', {
    src: 'https://picsum.photos/150',
    alt: 'Profile',
    className: 'photo'
  });

  // 2. Text Input component
  const inputElement = React.createElement('input', {
    type: 'text',
    placeholder: 'Type your name...',
    value: name,
    onChange: (e) => setName(e.target.value),
    className: 'text-input'
  });

  // 3. Greeting display text component
  const textElement = React.createElement('h2', { 
    className: 'name' 
  }, `Hello, ${name || 'dasdsadad'}!`);

  // 4. Wrap everything together inside the screen container
  return React.createElement('div', { className: 'screen' }, 
    imgElement, 
    inputElement, 
    textElement
  );
}

// Render the application container to the root DOM node
ReactDOM.render(
  React.createElement(App), 
  document.getElementById('root')
);