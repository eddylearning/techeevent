
// import React from 'react';

// const Button = ({ children, onClick, as: Component = 'button', variant = 'primary', ...props }) => {
//   const handleClick = (e) => {
//     console.log('Button clicked');
//     if (onClick) {
//       onClick(e);
//     }
//   };

//   return (
//     <Component
//       className={`btn btn-${variant}`}
//       onClick={handleClick}
//       {...props}
//     >
//       {children}
//     </Component>
//   );
// };

// export default Button;

import React from 'react';

const Button = ({ children, onClick, as: Component = 'button', variant = 'primary', ...props }) => {
  const handleClick = (e) => {
    console.log('Button clicked');
    if (onClick) {
      onClick(e);
    }
  };

  const getVariantClass = () => {
    switch (variant) {
      case 'secondary':
        return 'btn-secondary';
      case 'danger':
        return 'btn-danger';
      default:
        return 'btn-primary';
    }
  };

  return (
    <Component
      className={`btn ${getVariantClass()}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;