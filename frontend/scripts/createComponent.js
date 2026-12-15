/* eslint-disable */
const fs = require('fs');
const path = require('path');

const componentPath = process.argv[2];
const componentsPath = './src/components/';
const componentName = process.argv[3];

if (!componentPath) throw new Error(`Please enter first arg.`);
if (!componentName) throw new Error(`Please enter second arg.`);

const type = componentPath.split('/');

if (type[0] === 'a') type[0] = 'atoms';
if (type[0] === 'm') type[0] = 'molecules';
if (type[0] === 'o') type[0] = 'organisms';
if (type[0] === 's') type[0] = 'screens';
if (type[0] === 'l') type[0] = 'layout';
if (type[0] === 'd') type[0] = 'docs';

const fullPath = path.join(componentsPath, type.join('/'), componentName);
mkDirByPathSync(fullPath);

// Files paths
const componentJsPath = path.join(fullPath, `${componentName}.tsx`);
const componentStoryPath = path.join(fullPath, `${componentName}.stories.tsx`);
const indexPath = path.join(fullPath, 'index.ts');

// ============================================================
// Create component.js
// ============================================================
fs.writeFileSync(
  componentJsPath,
  `import { ReactNode } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

export type ${componentName}Props = {
  className?: string;
  children?: string | ReactNode;
};

const rootStyles = cntl\`
  ${componentName.split(/(?=[A-Z])/).join('-').toLowerCase()}
\`;

export const ${componentName} = ({ className, children }: ${componentName}Props) => {
  return <div className={classNames(rootStyles, className)}>{children}</div>;
};
`
);

// ============================================================
// Create component.stories.js
// ============================================================
fs.writeFileSync(
  indexPath,
  `export * from './${componentName}';
`
);

fs.writeFileSync(
  componentStoryPath,
  `import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ${componentName} } from '.';

export default {
  title: '${formatTitle(type.join('/'), componentName)}',
  component: ${componentName},
} as ComponentMeta<typeof ${componentName}>;

const Template: ComponentStory<typeof ${componentName}> = (args) => (
  <${componentName} {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: '${componentName}'
};
`
);

// ============================================================
// Helpers
// ============================================================
function formatTitle(pathName, component) {
  const capitalizedArray = pathName
    .split('/')
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1));
  const titleHeading = capitalizedArray[0];
  const titlePath = capitalizedArray.filter((item, index) => index !== 0);

  return `${titleHeading}/${
    titlePath.length > 0 ? `${titlePath.join('/')}/` : ''
  }${component}`;
}

// eslint-disable-next-line unicorn/prevent-abbreviations
function mkDirByPathSync(targetDirection, { isRelativeToScript = false } = {}) {
  const { sep } = path;
  const initialDirection = path.isAbsolute(targetDirection) ? sep : '';
  const baseDirection = isRelativeToScript ? __dirname : '.';

  return (
    targetDirection
      .split(sep)
      // eslint-disable-next-line unicorn/no-array-reduce
      .reduce((parentDirection, childDirection) => {
        const currentDirection = path.resolve(
          baseDirection,
          parentDirection,
          childDirection
        );
        try {
          fs.mkdirSync(currentDirection);
        } catch (error) {
          if (error.code === 'EEXIST') {
            // currentDirection already exists!
            return currentDirection;
          }

          // eslint-disable-next-line max-len
          // To avoid `EISDIR` error on Mac and `EACCES`-->`ENOENT` and `EPERM` on Windows.
          if (error.code === 'ENOENT') {
            // Throw the original parentDirection error on currentDirection `ENOENT` failure.
            throw new Error(
              `EACCES: permission denied, mkdir '${parentDirection}'`
            );
          }

          const caughtError = ['EACCES', 'EPERM', 'EISDIR'].includes(
            error.code
          );
          if (
            (!caughtError || caughtError) &&
            currentDirection === path.resolve(targetDirection)
          ) {
            throw error; // Throw if it's just the last created dir.
          }
        }

        return currentDirection;
      }, initialDirection)
  );
}
