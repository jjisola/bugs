# Bugs

## Prereqs

### Install Git
- Make sure Git is installed

```powershell
winget install --id Git.Git -e
``` 
- check with 'git --version' on powershell

### Install NVM -> NPM and Node
- https://github.com/coreybutler/nvm-windows/releases
<img src="screenshots\nvm.png" alt="NVM Install" width="700" />

```powershell
nvm install 22.18.0
nvm use 22.18.0
node -v #should print 22.18.0
npm -v #should print 10.8.2 but as long as it works
```

### Use Make on Windows

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
irm get.scoop.sh | iex
scoop install make
make --version 
```

## Install and Run

### clone repo
- open folder for project, open folder in VSCode
- open powershell

```powershell
git clone https://github.com/jjisola/bugs.git
cd bugs
make install
```

### To run program
- with Make
```powershell
make
```
- without Make
```powershell
npm run dev
```




